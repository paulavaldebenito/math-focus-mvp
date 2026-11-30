"""Plantilla de evidencia (Excel) para la postulación: tablas anonimizadas + hoja Resumen con fórmulas.

Salida: ~/Desktop/Eureka-evidencia/eureka-evidencia-plantilla.xlsx

La plantilla va VACÍA a propósito: cada cifra del Resumen se calcula con fórmulas desde las tablas, así
que solo muestra lo que se ingrese de registros reales (o lo que exporte la app). La taxonomía de errores
y los códigos de regla son los del motor de Eureka (server/prisma/seed.ts, server/src/adaptive/adaptiveEngine.ts),
los mismos de la lámina «5 tipos de error».
"""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.comments import Comment
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = Path.home() / "Desktop" / "Eureka-evidencia" / "eureka-evidencia-plantilla.xlsx"
ROWS = 1000  # filas preparadas con validaciones y fórmulas en cada tabla

F = "Arial"
H_FILL = PatternFill("solid", fgColor="1F3A5F")
IN_FILL = PatternFill("solid", fgColor="FFF2CC")  # celdas que se llenan a mano
CALC_FILL = PatternFill("solid", fgColor="EDEDED")  # columnas calculadas: no tocar
thin = Side(style="thin", color="BFBFBF")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
WRAP = Alignment(wrap_text=True, vertical="top")

ERROR_TYPES = [
    ("E1_OP", 1, "Conceptual", "Confusión de operación"),
    ("E2_RES", 2, "Procedimental", "Error de procedimiento"),
    ("E2_CAL", 2, "Procedimental", "Error de cálculo puntual"),
    ("E3_PREG", 3, "Comprensión lectora", "No responde lo que se pregunta"),
    ("E3_DATO", 3, "Comprensión lectora", "Uso incorrecto de un dato"),
]
RULES = [
    ("TWO_CONCEPTUAL_ERRORS", "Baja un nivel con apoyo visual", "2 errores conceptuales (nivel 1) seguidos"),
    ("THREE_CORRECT_NO_HELP", "Sube un nivel", "3 respuestas correctas seguidas sin pista"),
    ("FAST_THEN_WRONG", "Invita a releer con calma", "Respuesta en menos de 2,8 s seguida de error"),
    ("FATIGUE_SIGNAL", "Ofrece una pausa", "3 respuestas incorrectas seguidas"),
    ("REPEATED_HINTS", "Mantiene el nivel y lo explica", "Pistas en las últimas 2 preguntas"),
    ("NO_RULE_TRIGGERED", "Sin cambio", "Ninguna regla aplicó"),
]


def header(ws, cols, widths):
    for i, (name, w) in enumerate(zip(cols, widths), start=1):
        c = ws.cell(row=1, column=i, value=name)
        c.font = Font(name=F, bold=True, color="FFFFFF")
        c.fill = H_FILL
        c.alignment = Alignment(wrap_text=True, vertical="center")
        c.border = BOX
        ws.column_dimensions[get_column_letter(i)].width = w
    ws.freeze_panes = "A2"
    ws.row_dimensions[1].height = 32


def body(ws, ncols, calc_cols=(), formats=None):
    formats = formats or {}
    for r in range(2, ROWS + 2):
        for c in range(1, ncols + 1):
            cell = ws.cell(row=r, column=c)
            cell.font = Font(name=F)
            cell.fill = CALC_FILL if c in calc_cols else IN_FILL
            cell.border = BOX
            if c in formats:
                cell.number_format = formats[c]


def listv(ws, formula, col, prompt):
    dv = DataValidation(type="list", formula1=formula, allow_blank=True, showErrorMessage=True,
                        errorTitle="Valor no válido", error=prompt)
    ws.add_data_validation(dv)
    dv.add(f"{col}2:{col}{ROWS + 1}")


def main():
    wb = Workbook()

    # ---------------- Instrucciones ----------------
    ins = wb.active
    ins.title = "Instrucciones"
    ins.column_dimensions["A"].width = 120
    lines = [
        ("Plantilla de evidencia — Eureka", Font(name=F, bold=True, size=16)),
        ("Esta plantilla viene vacía a propósito. Cada cifra de la hoja Resumen se calcula con fórmulas a partir de las "
         "tablas: solo muestra lo que se ingrese de registros reales (listas de asistencia, registros de la app, pagos).", None),
        ("", None),
        ("Cómo se usa", Font(name=F, bold=True, size=12)),
        ("1. En la hoja Resumen, completa las celdas amarillas: fuente de los datos, período y los dos umbrales "
         "(sesiones mínimas para «uso recurrente» y ventana para «corrigió»).", None),
        ("2. Ingresa una fila por registro en Estudiantes, Sesiones, Errores_e_intervenciones y Familias_y_pagos. "
         "Solo se escriben las celdas amarillas.", None),
        ("3. Las columnas grises se calculan solas (total de sesiones, primera sesión, uso recurrente). No las escribas.", None),
        ("4. Las listas desplegables (colegio, tipo de error, regla, sí/no) evitan valores que después no cuadran.", None),
        ("4b. fuente_registro: de dónde sale cada fila (ej.: «lista asistencia taller C1, foto 2025-10-14», «planilla pagos nov 2025»). Guarda esos originales: son el respaldo si alguien pide verificar.", None),
        ("5. Para el PDF: Archivo → Exportar como PDF solo la hoja Resumen.", None),
        ("", None),
        ("Formato esperado (ejemplo de formato, NO es un dato: no lo copies a las tablas)", Font(name=F, bold=True, size=12)),
        ("Estudiantes:  E001 | C1 | 4° | (calculado) | (calculado) | (calculado) | no", None),
        ("Sesiones:  S0001 | E001 | 2026-09-02 | 14 | 10 | 1", None),
        ("Errores_e_intervenciones:  E001 | 2026-09-02 | MA04 OA08 | E1_OP | TWO_CONCEPTUAL_ERRORS | sí", None),
        ("Familias_y_pagos:  F01 | afterschool | 2026-09-01 | CLP | 10000 | 2 | sí", None),
        ("", None),
        ("Lo que NO debe aparecer", Font(name=F, bold=True, size=12)),
        ("• Nombres de niños o apoderados, RUT, correos, teléfonos ni nombres reales de colegios. Usa códigos (E001, C1, F01). "
         "Guarda la tabla de correspondencia código ↔ persona fuera de este archivo.", None),
        ("• Diagnósticos. A lo más, la columna declaró_dificultad_atención (sí/no), solo si la familia lo contó. "
         "Eureka no interpreta errores como señal de déficit atencional.", None),
        ("", None),
        ("Origen de la taxonomía y las reglas", Font(name=F, bold=True, size=12)),
        ("Los 5 tipos de error y los códigos de regla de la hoja Catálogos son los del motor de Eureka, los mismos de la lámina "
         "«5 tipos de error y su intervención». Si los registros vienen de otra fuente (talleres en papel), deja regla_aplicada vacía: "
         "esa columna solo existe para práctica hecha en la app.", None),
    ]
    for i, (text, font) in enumerate(lines, start=1):
        c = ins.cell(row=i, column=1, value=text)
        c.font = font or Font(name=F)
        c.alignment = Alignment(wrap_text=True, vertical="top")

    # ---------------- Catálogos ----------------
    cat = wb.create_sheet("Catálogos")
    header(cat, ["tipo_error", "nivel", "categoría", "descripción"], [14, 8, 22, 36])
    for r, row in enumerate(ERROR_TYPES, start=2):
        for c, v in enumerate(row, start=1):
            cat.cell(row=r, column=c, value=v).font = Font(name=F)
    cat["F1"], cat["G1"], cat["H1"] = "regla_aplicada", "qué hace", "cuándo se activa"
    for col, w in zip("FGH", (28, 32, 44)):
        cat[f"{col}1"].font = Font(name=F, bold=True, color="FFFFFF")
        cat[f"{col}1"].fill = H_FILL
        cat.column_dimensions[col].width = w
    for r, row in enumerate(RULES, start=2):
        for c, v in enumerate(row, start=6):
            cat.cell(row=r, column=c, value=v).font = Font(name=F)
    cat["J1"], cat["K1"], cat["L1"], cat["M1"], cat["N1"] = "colegio", "sí/no", "canal", "moneda", "curso"
    for col in "JKLMN":
        cat[f"{col}1"].font = Font(name=F, bold=True, color="FFFFFF")
        cat[f"{col}1"].fill = H_FILL
        cat.column_dimensions[col].width = 14
    for i, v in enumerate(["C1", "C2", "C3", "C4", "C5"], start=2):
        cat[f"J{i}"] = v
    cat["K2"], cat["K3"] = "sí", "no"
    cat["L2"], cat["L3"] = "afterschool", "lista de espera"
    cat["M2"], cat["M3"] = "CLP", "USD"
    for i, v in enumerate(["1°", "2°", "3°", "4°", "5°", "6°"], start=2):
        cat[f"N{i}"] = v
    cat["A9"] = "Fuente: server/prisma/seed.ts (tipos de error) y server/src/adaptive/adaptiveEngine.ts (reglas)."
    cat["A9"].font = Font(name=F, italic=True, color="595959")

    # ---------------- Estudiantes ----------------
    est = wb.create_sheet("Estudiantes")
    header(est, ["id_estudiante", "colegio", "curso", "fecha_primera_sesion", "total_sesiones", "uso_recurrente",
                 "declaró_dificultad_atención (opcional)"], [14, 10, 8, 20, 15, 15, 24])
    body(est, 7, calc_cols=(4, 5, 6), formats={4: "yyyy-mm-dd", 5: "0"})
    for r in range(2, ROWS + 2):
        est[f"D{r}"] = f'=IF(A{r}="","",IF(E{r}=0,"",_xlfn.MINIFS(Sesiones!$C:$C,Sesiones!$B:$B,A{r})))'
        est[f"E{r}"] = f'=IF(A{r}="","",COUNTIF(Sesiones!$B:$B,A{r}))'
        est[f"F{r}"] = f'=IF(A{r}="","",IF(E{r}>=Resumen!$C$8,"sí","no"))'
    listv(est, "Catálogos!$J$2:$J$6", "B", "Usa un código de colegio (C1…C5).")
    listv(est, "Catálogos!$N$2:$N$7", "C", "Curso de 1° a 6°.")
    listv(est, "Catálogos!$K$2:$K$3", "G", "sí o no")
    est["E1"].comment = Comment("Se calcula desde la hoja Sesiones.", "Eureka")
    est["F1"].comment = Comment("«sí» si total_sesiones ≥ el umbral de Resumen!C8.", "Eureka")

    # ---------------- Sesiones ----------------
    ses = wb.create_sheet("Sesiones")
    header(ses, ["id_sesion", "id_estudiante", "fecha", "duracion_min", "ejercicios_resueltos", "pausas_regulacion", "fuente_registro"],
           [12, 14, 12, 13, 19, 18, 34])
    body(ses, 7, formats={3: "yyyy-mm-dd", 4: "0", 5: "0", 6: "0"})
    ses["F1"].comment = Comment("Pausas de respiración o movimiento en la sesión (solo práctica en la app).", "Eureka")

    # ---------------- Errores e intervenciones ----------------
    err = wb.create_sheet("Errores_e_intervenciones")
    header(err, ["id_estudiante", "fecha", "concepto (código OA)", "tipo_error", "regla_aplicada", "corrigió_después", "fuente_registro"],
           [14, 12, 20, 12, 26, 17, 34])
    body(err, 7, formats={2: "yyyy-mm-dd"})
    listv(err, "Catálogos!$A$2:$A$6", "D", "Usa uno de los 5 tipos de error de Catálogos.")
    listv(err, "Catálogos!$F$2:$F$7", "E", "Usa un código de regla de Catálogos, o deja vacío.")
    listv(err, "Catálogos!$K$2:$K$3", "F", "sí o no")
    err["E1"].comment = Comment("Solo para práctica en la app Eureka. En talleres o en papel, déjala vacía.", "Eureka")
    err["F1"].comment = Comment("Según la definición de «corrigió» en Resumen (fila 11).", "Eureka")

    # ---------------- Familias y pagos ----------------
    fam = wb.create_sheet("Familias_y_pagos")
    header(fam, ["id_familia", "canal", "fecha_inicio", "moneda", "precio_mensual", "meses_pagados", "activa",
                 "total_pagado", "fuente_registro"], [12, 16, 13, 9, 15, 15, 9, 14, 34])
    body(fam, 9, calc_cols=(8,), formats={3: "yyyy-mm-dd", 5: "#,##0", 6: "0", 8: "#,##0"})
    for r in range(2, ROWS + 2):
        fam[f"H{r}"] = f'=IF(A{r}="","",E{r}*F{r})'
    listv(fam, "Catálogos!$L$2:$L$3", "B", "afterschool o lista de espera")
    listv(fam, "Catálogos!$M$2:$M$3", "D", "CLP o USD")
    listv(fam, "Catálogos!$K$2:$K$3", "G", "sí o no")

    # ---------------- Resumen ----------------
    res = wb.create_sheet("Resumen", 0)
    for col, w in zip("ABCDEF", (34, 58, 14, 14, 14, 40)):
        res.column_dimensions[col].width = w
    res["A1"] = "Eureka — Hoja resumen de evidencia"
    res["A1"].font = Font(name=F, bold=True, size=16)
    res["A2"] = "Cada resultado se calcula con fórmulas desde las tablas de este archivo. IDs anónimos."
    res["A2"].font = Font(name=F, italic=True, color="595959")

    inputs = [
        (4, "Fuente de los datos", "", "Ej.: registros de la app Eureka / listas de asistencia del taller. Obligatorio."),
        (5, "Período", "", "Ej.: 2026-09-01 a 2026-11-30"),
        (6, "Fecha de corte", "", ""),
        (8, "Umbral «uso recurrente» (sesiones mínimas)", 4, "Tú lo defines. Se usa en Estudiantes!F."),
        (11, "Definición de «corrigió»", "Respondió bien, sin pista, el siguiente ejercicio del mismo concepto (OA) en la misma sesión o la siguiente.",
         "Edítala si usas otra; corrigió_después debe registrarse con esta regla."),
    ]
    for r, label, val, note in inputs:
        res[f"A{r}"] = label
        res[f"A{r}"].font = Font(name=F, bold=True)
        if r == 11:
            res.merge_cells(f"B{r}:E{r}")
        cell = res[f"B{r}"] if r != 8 else res[f"C{r}"]
        cell.value = val
        cell.fill = IN_FILL
        cell.font = Font(name=F, color="0000FF")
        cell.border = BOX
        cell.alignment = WRAP
        res[f"F{r}"] = note
        res[f"F{r}"].font = Font(name=F, italic=True, color="595959")
        res[f"F{r}"].alignment = WRAP
    res.row_dimensions[11].height = 34

    hr = 13
    for i, h in enumerate(["Indicador", "Definición", "Numerador", "Denominador", "Resultado", "Cómo se calcula"], start=1):
        c = res.cell(row=hr, column=i, value=h)
        c.font = Font(name=F, bold=True, color="FFFFFF")
        c.fill = H_FILL
        c.border = BOX
    E, S, X, FA = "Estudiantes", "Sesiones", "Errores_e_intervenciones", "Familias_y_pagos"
    n_est = f'COUNTIF({E}!$A$2:$A${ROWS + 1},"?*")'
    metrics = [
        ("Estudiantes registrados", "Estudiantes con un id en la hoja Estudiantes.", n_est, "", f"=C{{r}}",
         "Conteo de id_estudiante.", "0"),
        ("Uso recurrente", '="Estudiantes con al menos "&C8&" sesiones registradas, sobre el total de estudiantes registrados."',
         f'COUNTIF({E}!$F$2:$F${ROWS + 1},"sí")', n_est, '=IF(D{r}=0,"—",C{r}/D{r})',
         "Numerador: uso_recurrente = sí. Denominador: estudiantes registrados.", "0.0%"),
        ("Sesiones registradas", "Filas en la hoja Sesiones.", f'COUNTIF({S}!$A$2:$A${ROWS + 1},"?*")', "", "=C{r}",
         "Conteo de id_sesion.", "0"),
        ("Sesiones por estudiante (promedio)", "Sesiones registradas / estudiantes registrados.",
         f'COUNTIF({S}!$A$2:$A${ROWS + 1},"?*")', n_est, '=IF(D{r}=0,"—",C{r}/D{r})', "", "0.0"),
        ("Errores con seguimiento", "Errores registrados con corrigió_después = sí o no (los vacíos no cuentan).",
         f'COUNTIF({X}!$F$2:$F${ROWS + 1},"sí")+COUNTIF({X}!$F$2:$F${ROWS + 1},"no")', "", "=C{r}", "", "0"),
        ("Corrigió el concepto", "=B11", f'COUNTIF({X}!$F$2:$F${ROWS + 1},"sí")',
         f'COUNTIF({X}!$F$2:$F${ROWS + 1},"sí")+COUNTIF({X}!$F$2:$F${ROWS + 1},"no")', '=IF(D{r}=0,"—",C{r}/D{r})',
         "Numerador: corrigió_después = sí. Denominador: errores con seguimiento (sí + no). Unidad: evento de error, no estudiante.", "0.0%"),
        ("Corrigió — solo errores conceptuales (E1_OP)", "Igual que la fila anterior, solo para tipo_error = E1_OP.",
         f'COUNTIFS({X}!$D$2:$D${ROWS + 1},"E1_OP",{X}!$F$2:$F${ROWS + 1},"sí")',
         f'COUNTIFS({X}!$D$2:$D${ROWS + 1},"E1_OP",{X}!$F$2:$F${ROWS + 1},"sí")+COUNTIFS({X}!$D$2:$D${ROWS + 1},"E1_OP",{X}!$F$2:$F${ROWS + 1},"no")',
         '=IF(D{r}=0,"—",C{r}/D{r})', "", "0.0%"),
        ("Familias registradas", "Filas en la hoja Familias_y_pagos.", f'COUNTIF({FA}!$A$2:$A${ROWS + 1},"?*")', "", "=C{r}", "", "0"),
        ("Familias activas", "activa = sí, sobre familias registradas.", f'COUNTIF({FA}!$G$2:$G${ROWS + 1},"sí")',
         f'COUNTIF({FA}!$A$2:$A${ROWS + 1},"?*")', '=IF(D{r}=0,"—",C{r}/D{r})', "", "0.0%"),
        ("Ingresos acumulados (CLP)", "Suma de precio_mensual × meses_pagados, familias en CLP.",
         f'SUMIFS({FA}!$H$2:$H${ROWS + 1},{FA}!$D$2:$D${ROWS + 1},"CLP")', "", "=C{r}", "", "#,##0"),
        ("Ingresos acumulados (USD)", "Suma de precio_mensual × meses_pagados, familias en USD.",
         f'SUMIFS({FA}!$H$2:$H${ROWS + 1},{FA}!$D$2:$D${ROWS + 1},"USD")', "", "=C{r}", "", "#,##0"),
    ]
    for i, (name, definition, num, den, result, how, fmt) in enumerate(metrics):
        r = hr + 1 + i
        res[f"A{r}"] = name
        res[f"B{r}"] = definition
        res[f"C{r}"] = f"={num}"
        res[f"D{r}"] = f"={den}" if den else None
        res[f"E{r}"] = result.format(r=r)
        res[f"F{r}"] = how
        for col in "ABCDEF":
            c = res[f"{col}{r}"]
            c.font = Font(name=F, bold=(col in "AE"))
            c.border = BOX
            c.alignment = WRAP
        res[f"C{r}"].number_format = fmt if fmt != "0.0%" else "0"
        res[f"D{r}"].number_format = "0"
        res[f"E{r}"].number_format = fmt
        res.row_dimensions[r].height = 46
    foot = hr + len(metrics) + 2
    res[f"A{foot}"] = ("Todos los datos son anónimos (E001, C1, F01). La correspondencia código ↔ persona se guarda fuera de "
                      "este archivo. No incluye diagnósticos.")
    res[f"A{foot}"].font = Font(name=F, italic=True, color="595959")
    res.merge_cells(f"A{foot}:F{foot}")
    res.page_setup.orientation = "landscape"
    res.page_setup.fitToWidth = 1
    res.page_setup.fitToHeight = 0
    res.sheet_properties.pageSetUpPr.fitToPage = True
    res.print_area = f"A1:F{foot}"

    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
