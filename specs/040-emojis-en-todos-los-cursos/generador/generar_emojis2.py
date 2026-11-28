# Segunda pasada: comparar (1°), razones (6°), porcentajes (6°) y fracciones (3°–6°).
import json,re,collections
d={e['id']:e for e in json.load(open('banco_diag.json'))}
out=json.load(open('dibujos_emoji_borrador.json'))
COLOR={'roj':'🔴','azul':'🔵','verde':'🟢','amarill':'🟡','morad':'🟣','naranj':'🟠','blanc':'⚪','negr':'⚫','caf':'🟤','rosad':'🩷'}
NOUN={'niña':'👧','niño':'👦','harina':'🌾','leche':'🥛','agua':'💧','jugo':'🧃','manzana':'🍎','pera':'🍐','perro':'🐶','gato':'🐱','ganad':'🏆','perdi':'❌','limón':'🍋','limon':'🍋','azúcar':'🍬','arroz':'🍚','huevo':'🥚','plátano':'🍌','frutilla':'🍓','galleta':'🍪','lápiz':'✏️','lápices':'✏️'}
def emoji_for(phrase,used):
  ph=phrase.lower()
  for k,v in COLOR.items():
    if k in ph and v not in used: return v
  for k,v in NOUN.items():
    if k in ph and v not in used: return v
  for v in ('🟠','🟣'):
    if v not in used: return v
PAIR=r'(\d+) ([a-záéíóúñ]+(?: (?:de )?[a-záéíóúñ]+){0,3}?) (?:y|por cada) (\d+) ([a-záéíóúñ]+(?: (?:de )?[a-záéíóúñ]+){0,3}?)[.,?]'
PAIR_EN=r'(\d+) ([a-z]+(?: (?:of )?[a-z]+){0,3}?) (?:and|for every) (\d+) ([a-z]+(?: (?:of )?[a-z]+){0,3}?)[.,?]'
new=collections.Counter()
for i,e in d.items():
  if i in out or e['visual'] or e['imageSource']=='emoji_pictograph': continue
  p=e['prompt']; pe=e['promptEn'] or ''; oa=e['oa']; vis=None
  # Comparar dos cantidades (1°) y razones simples (6°): dos grupos con nombre.
  if oa in ('MA01 OA04','MA06 OA03') and '%' not in p:
    m=re.search(PAIR,p); me=re.search(PAIR_EN,pe)
    if m and me and int(m.group(1))==int(me.group(1)) and int(m.group(3))==int(me.group(3)):
      a,b=int(m.group(1)),int(m.group(3)); m_swap=False
      if 0<a<=20 and 0<b<=20 and len(re.findall(r'\d+',re.sub(r'\d+ : \d+','',p)))<=3:
        ea=emoji_for(m.group(2),[]); eb=emoji_for(m.group(4),[ea])
        mode='razon' if oa=='MA06 OA03' else 'compara'
        if mode=='razon' and re.search(r'total',p): continue
        if mode=='razon':
          q=re.search(r'razón entre (?:los |las |el |la )?(.+?) y (?:los |las |el |la )?(.+?)[?,]',p)
          if not q: continue
          first=q.group(1).lower()
          ga,gb=m.group(2).lower(),m.group(4).lower()
          # ¿La pregunta nombra primero el segundo grupo del enunciado? Se invierte el dibujo.
          def score(lbl): return sum(1 for w in lbl.split() if len(w)>3 and w[:5] in first)
          if score(gb)>score(ga): m_swap=True
          elif score(ga)>score(gb): m_swap=False
          else: continue
        # En comparar, la respuesta es un nombre del grupo: el dibujo muestra las cantidades del enunciado.
        A={"n":a,"emoji":ea,"label":{"es":m.group(2),"en":me.group(2)}}; B={"n":b,"emoji":eb,"label":{"es":m.group(4),"en":me.group(4)}}
        if mode=='razon' and m_swap: A,B=B,A
        vis={"kind":"dosgrupos","mode":mode,"a":A,"b":B}
    # «Ana encontró 8 … y Pedro encontró 13»
    if vis is None and oa=='MA01 OA04':
      m=re.search(r'([A-ZÁÉÍÓÚ][a-záéíóúñ]+) \w+ (\d+) .*? y ([A-ZÁÉÍÓÚ][a-záéíóúñ]+) \w+ (\d+)',p)
      if m and int(m.group(2))<=20 and int(m.group(4))<=20 and m.group(1) in pe and m.group(3) in pe:
        vis={"kind":"dosgrupos","mode":"compara","a":{"n":int(m.group(2)),"emoji":"🔵","label":{"es":m.group(1),"en":m.group(1)}},"b":{"n":int(m.group(4)),"emoji":"🟠","label":{"es":m.group(3),"en":m.group(3)}}}
  # Porcentajes: «el P% de T», descuentos y gastos.
  if vis is None and oa=='MA06 OA04':
    m=re.search(r'(\d+)\s?%',p)
    if m:
      P=int(m.group(1)); T=[int(x.group(1).replace('.','')) for x in re.finditer(r'(?<![\d.])(\d{1,3}(?:\.\d{3})+|\d+)(?![\d.]*\s?%)',p)]
      if len(T)==1 and P%5==0 and 0<P<100 and not re.search(r'qué porcentaje',p,re.I):
        cells=10 if P%10==0 else (4 if P%25==0 else 20)
        vis={"kind":"porcentaje","percent":P,"cells":cells,"total":T[0],"money":'$' in p}
  # Fracciones: solo cuando el enunciado describe partes de un entero y la pregunta no es comparar u ordenar.
  if vis is None and oa in ('MA03 OA11','MA04 OA08','MA05 OA07','MA06 OA05','MA06 OA06'):
    if not re.search(r'(ordena|mayor|menor|misma|equivalente|compar|más larg|más cort|recta|qué indica|por qué número|simplific|amplific)',p,re.I):
      m=re.search(r'(?:divide|dividió|corta|cortó|parte|partió|reparte)[a-z ]* en (\d+) (?:partes|trozos|tramos|zonas|pedazos|porciones|secciones)[a-z ]*iguales',p)
      if m:
        den=int(m.group(1)); ks=[int(x) for x in re.findall(r'\b(\d+)\b',p[m.end():]) if int(x)<=den]
        if 2<=den<=12 and ks and sum(ks)<=den and not re.search(r'\d+/\d+',p):
          if len(ks)>1 and re.search(r'(^Dos |del otro|de la otra|otr[oa]s? \w+ igual|dos \w+ iguales|cada un[oa] (?:tiene|pinta|usa|come))',p):
            vis={"kind":"fraccion","bars":[{"den":den,"parts":[k]} for k in ks]}
          else:
            vis={"kind":"fraccion","bars":[{"den":den,"parts":ks}]}
  if vis:
    out[i]={"oa":oa,"grade":e['grade'],"prompt":p,"correct":e['correct'],"imageKind":e['imageKind'],"visual":vis}; new[oa]+=1
json.dump(out,open('dibujos_emoji_borrador.json','w'),ensure_ascii=False,indent=1)
print("total:",len(out),dict(new))
