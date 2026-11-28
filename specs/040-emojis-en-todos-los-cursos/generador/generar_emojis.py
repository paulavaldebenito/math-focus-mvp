import json,re,collections,sys
d=json.load(open('banco_diag.json'))
NUM=re.compile(r'(?<![\d/])\d{1,3}(?:\.\d{3})+(?![\d/])|(?<![\d/.])\d+(?![\d/])')
WORDS={'dos':2,'tres':3,'cuatro':4,'cinco':5,'seis':6,'siete':7,'ocho':8,'nueve':9,'diez':10,'once':11,'doce':12}
def norm(t):
  t=re.sub(r'\b(%s)\b'%'|'.join(WORDS),lambda m:str(WORDS[m.group(1).lower()]),t,flags=re.I)
  return t
def nums(t):
  t=norm(t); t=re.sub(r'de \d+ en \d+','',t)
  return [int(x.replace('.','')) for x in NUM.findall(t)]
def ans(lbl):
  if lbl is None or '/' in lbl or ':' in lbl or '%' in lbl: return None
  m=NUM.findall(lbl)
  if len(m)==1: return (int(m[0].replace('.','')),None)
  if len(m)==2 and 'resto' in lbl: return tuple(int(x.replace('.','')) for x in m)
  return None
fmt=lambda k: f"{k:,}".replace(',','.')
PEOPLE=r'(amig[oa]s|niñ[oa]s|estudiantes|personas|compañer[oa]s|equipos|jugador[ea]s|colegios|clubes|cursos|familias|herman[oa]s|alumn[oa]s|integrantes|socios|invitados)'
CONT=r'(cajas|bolsas|bolsitas|paquetes|sobres|bandejas|platos|frascos|canastos|filas|mesas|vans|buses|autos|botes|cajitas|estuches|trozos|partes|grupos|columnas|repisas|corrales|páginas|floreros|macetas|tarros|potes|mochilas|carros|equipos|tubos|cajones|sacos)'
REMOVE=r'(regal|com(e|ió|ieron)|pierd|perdi|qued|us(a|ó|aron)|gast|vend|prest|se llev|se fue|salier|rompi|sac|devolvi|bajaron)'
MISSING=r'(faltan|falta|demás|los otros|las otras|el resto|algun[oa]s)'
def each_of(p,x,y):
  hits=[]
  for k in (x,y):
    s=re.escape(fmt(k))
    if (re.search(r'cada \w+ (?:\w+ ){0,3}\$?%s\b'%s,p) or re.search(r'\b\$?%s(?: \w+){0,2},? cada (?:un|día|semana|mes|vez)'%s,p)
        or re.search(r'\bcon %s\b'%s,p) or re.search(r'de \$?%s cada'%s,p) or re.search(r'%s \w+ (?:en|por) cada'%s,p)):
      hits.append(k)
  return hits[0] if len(hits)==1 else None
out={}; why=collections.Counter(); by=collections.Counter(); tot=collections.Counter()
for e in d:
  oa=e['oa']; tot[oa]+=1
  if e['visual']: why['ya tiene dibujo']+=1; continue
  if e['imageSource']=='emoji_pictograph': why['ya tiene pictograma emoji']+=1; continue
  p=norm(e['prompt'])
  if '%' in p or '/' in p: why['porcentaje o fracción']+=1; continue
  n=nums(e['prompt']); A=ans(e['correct'])
  if A is None: why['respuesta no numérica']+=1; continue
  a,rest=A
  if len(n)!=2: why['más o menos de 2 números']+=1; continue
  x,y=n; big=max(x,y); small=min(x,y); v=None
  explicit=re.search(r'(\d[\d.]*)\s*([×÷+−-])\s*(\d[\d.]*)',p)
  if rest is not None or re.search(r'(sobra|resto|como mínimo|al menos|nadie quede)',p):
    why['resto o redondeo: sin dibujo (revisión)']+=1; continue
  elif a==x+y: v=('add',x,y)
  elif a==big-small and small>0: v=('sub',big,small)
  elif a==x*y and min(x,y)>1: v=('mul',x,y)
  elif small>1 and (big%small==0 and a==big//small or re.search(r'(sobra|resto)',p) and a==big%small
                    or re.search(r'(como mínimo|al menos|nadie quede)',p) and a==-(-big//small)
                    or re.search(r'complet',p) and a==big//small): v=('div',big,small)
  if v is None: why['no calza un modelo']+=1; continue
  op,P,Q=v; vis=None
  if op=='add':
    vis={"kind":"combine","a":x,"b":y,"emoji":"🔵"} if x+y<=20 else ({"kind":"bloques","terms":[x,y],"op":"+"} if x+y<=9999 else None)
  elif op=='sub':
    if P<=20:
      if re.search(MISSING,p): vis={"kind":"faltante","known":Q,"total":P,"emoji":"🔵"}
      elif re.search(REMOVE,p): vis={"kind":"takeaway","total":P,"removed":Q,"emoji":"🔵"}
    elif P<=9999 and (re.search(MISSING,p) or re.search(REMOVE,p) or re.search(r'(diferencia|cuánt[oa]s? más|menos|−|-)',p)):
      vis={"kind":"bloques","terms":[P,Q],"op":"−"}
  elif op=='mul':
    if explicit and explicit.group(2)=='×':
      g,ea=int(explicit.group(1).replace('.','')),int(explicit.group(3).replace('.',''))   # a × b = a grupos de b
      if {g,ea}=={x,y}:
        if a<=81 and ea<=9 and g<=10 and '$' not in p: vis={"kind":"grupos","groups":g,"each":ea,"unknown":"total","emoji":"🔵","container":"📦"}
        elif a<=9999 and max(g,ea)<=999: vis={"kind":"bloques","terms":[max(g,ea),min(g,ea)],"op":"×"}
    else:
      ea=each_of(p,x,y)
      if ea is not None:
        g=a//ea
        if a<=81 and ea<=9 and g<=10 and '$' not in p: vis={"kind":"grupos","groups":g,"each":ea,"unknown":"total","emoji":"🔵","container":"📦"}
        elif a<=9999 and ea<=999 and g<=9: vis={"kind":"bloques","terms":[ea,g],"op":"×","repeat":True}
  elif op=='div':
    # Repartir (cuánto le toca a cada uno) o agrupar (cuántos grupos salen): solo con una señal clara en el
    # enunciado; si no la hay, no se dibuja grupos (el dibujo contaría otra historia que el enunciado).
    reparto=bool(re.search(r'(entre %s\b|en %s (?:partes|grupos|cajas|bolsas|bandejas|platos|equipos|filas|mesas)\b|partes iguales)'%(Q,Q),p)) or bool(re.search(r'\b%s (?:\w+ )?iguales'%Q,p))
    agrupa=bool(re.search(r'\b[a-záéíóúñ]+s de %s\b(?! en)'%Q,p) or re.search(r'cada \w+ (?:\w+ ){0,2}(lleva|caben|trae|tiene|va|van|entran|cabe) %s\b'%Q,p) or re.search(r'\bde a %s\b'%Q,p))
    if reparto==agrupa and not explicit: why['división sin señal clara']+=1; continue
    if explicit and not (reparto or agrupa): reparto=True  # «48 ÷ 8»: se lee como reparto
    if reparto and agrupa: why['división ambigua']+=1; continue
    cont='🧒' if re.search(r'entre %s %s'%(Q,PEOPLE),p) else '📦'
    if P<=81 and Q<=10 and '$' not in p and not re.search(r'\d+ ?(cm|m|km|kg|g|L|ml)\b',p):
      vis={"kind":"grupos","total":P,("each" if agrupa else "groups"):Q,"unknown":("groups" if agrupa else "each"),"emoji":"🔵","container":cont}
    elif P<=999 and Q<=12:
      vis={"kind":"bloques","terms":[P,Q],"op":"÷"} if agrupa or not re.search(r'(reparte|entre|partes iguales)',p) else {"kind":"bloques","terms":[P,Q],"op":"÷","container":cont}
  if vis is None: why['calza pero sin dibujo adecuado']+=1; continue
  out[e['id']]={"oa":oa,"grade":e['grade'],"prompt":e['prompt'],"correct":e['correct'],"imageKind":e['imageKind'],"visual":vis}
  by[oa]+=1
json.dump(out,open('dibujos_emoji_borrador.json','w'),ensure_ascii=False,indent=1)
print("con dibujo nuevo:",len(out)); print(dict(why))
for oa in sorted(tot): print(f"  {oa}: {by[oa]}/{tot[oa]}")
