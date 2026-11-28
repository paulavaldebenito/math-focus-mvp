#!/usr/bin/env bash
# Avisos al celular (specs/032): genera las claves VAPID de producción y guarda la privada en Secrets
# Manager (💲 USD 0,40 al mes). Imprime los dos valores que van a la pila de CloudFormation:
#   VapidClavePublica y SecretoVapidArn.
# Se corre UNA vez. Si el secreto ya existe, solo muestra sus datos (no cambia las claves: cambiarlas
# obliga a que cada familia vuelva a activar los avisos en su celular).
set -euo pipefail
export AWS_PROFILE="${AWS_PROFILE:-eureka}" AWS_REGION="${AWS_REGION:-sa-east-1}"
NOMBRE="eureka/vapid-privada"
CUENTA=$(aws sts get-caller-identity --query Account --output text)
[ "$CUENTA" = "034726292734" ] || { echo "Perfil en la cuenta $CUENTA, no en la de Eureka. Me detengo." >&2; exit 1; }

if ARN=$(aws secretsmanager describe-secret --secret-id "$NOMBRE" --query ARN --output text 2>/dev/null); then
  PUBLICA=$(aws secretsmanager describe-secret --secret-id "$NOMBRE" --query 'Tags[?Key==`clave-publica`].Value' --output text)
  echo "El secreto ya existía."
else
  cd "$(dirname "$0")/../server"
  CLAVES=$(node -e 'const k=require("web-push").generateVAPIDKeys();console.log(k.publicKey+" "+k.privateKey)')
  PUBLICA=${CLAVES%% *}
  PRIVADA=${CLAVES##* }
  ARN=$(aws secretsmanager create-secret --name "$NOMBRE" \
    --description "Clave privada VAPID de los avisos al celular de Eureka (specs/032)" \
    --secret-string "$PRIVADA" --tags "Key=clave-publica,Value=$PUBLICA" --query ARN --output text)
  unset PRIVADA CLAVES
  echo "Secreto creado."
fi
echo "VapidClavePublica=$PUBLICA"
echo "SecretoVapidArn=$ARN"
