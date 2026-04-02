"""
Script para geração automática de Excel com Dashboard de RH.
Gera um arquivo .xlsx com:
  - Aba "Funcionários"  : dados cadastrais e mensais por colaborador
  - Aba "Resumo Mensal" : consolidação mensal de headcount, turnover, absenteísmo e folha
  - Aba "Dashboard"     : KPIs, tabelas formatadas e gráficos
"""

import random
from datetime import date, timedelta

from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, PieChart, Reference
from openpyxl.chart.label import DataLabelList
from openpyxl.styles import (
    Alignment,
    Border,
    Font,
    GradientFill,
    PatternFill,
    Side,
)
from openpyxl.utils import get_column_letter

# ──────────────────────────────────────────────
# 1. CONFIGURAÇÕES GERAIS
# ──────────────────────────────────────────────
random.seed(42)

DEPARTAMENTOS = ["Tecnologia", "Comercial", "Operações", "Financeiro", "RH", "Marketing"]
CARGOS = {
    "Tecnologia": ["Dev Jr", "Dev Pl", "Dev Sr", "Tech Lead", "Arquiteto"],
    "Comercial": ["Vendedor Jr", "Vendedor Pl", "Gerente Comercial", "SDR"],
    "Operações": ["Analista Op.", "Coordenador Op.", "Gerente Op.", "Supervisor"],
    "Financeiro": ["Analista Fin.", "Contador", "Gerente Financeiro", "CFO"],
    "RH": ["Analista RH", "HRBP", "Gerente RH", "Recrutador"],
    "Marketing": ["Analista Mkt", "Designer", "Gerente Mkt", "Social Media"],
}
ESTADOS = ["SP", "RJ", "MG", "RS", "PR", "SC", "BA"]
MESES = [
    "Jan/25", "Fev/25", "Mar/25", "Abr/25", "Mai/25", "Jun/25",
    "Jul/25", "Ago/25", "Set/25", "Out/25", "Nov/25", "Dez/25",
]

# Paleta de cores
COR_PRIMARIA    = "1F3864"   # azul escuro
COR_SECUNDARIA  = "2E75B6"   # azul médio
COR_DESTAQUE    = "ED7D31"   # laranja
COR_POSITIVO    = "70AD47"   # verde
COR_NEGATIVO    = "FF0000"   # vermelho
COR_HEADER_BG   = "1F3864"
COR_HEADER_FG   = "FFFFFF"
COR_LINHA_PAR   = "D6E4F0"
COR_LINHA_IMPAR = "FFFFFF"
COR_KPI_BG      = "E9F0FB"
COR_KPI_BORDA   = "2E75B6"


# ──────────────────────────────────────────────
# 2. FUNÇÕES AUXILIARES DE ESTILO
# ──────────────────────────────────────────────

def header_style(cell, bg=COR_HEADER_BG, fg=COR_HEADER_FG, bold=True, size=11, wrap=False):
    cell.font  = Font(bold=bold, color=fg, size=size)
    cell.fill  = PatternFill("solid", fgColor=bg)
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=wrap)


def kpi_box(ws, row, col, titulo, valor, subtitulo="", cor_borda=COR_KPI_BORDA):
    """Preenche um bloco de KPI (3 linhas x 2 colunas)."""
    cels = [
        ws.cell(row, col), ws.cell(row, col+1),
        ws.cell(row+1, col), ws.cell(row+1, col+1),
        ws.cell(row+2, col), ws.cell(row+2, col+1),
    ]
    for c in cels:
        c.fill = PatternFill("solid", fgColor=COR_KPI_BG)

    # título
    t = ws.cell(row, col, titulo)
    t.font = Font(bold=True, color=COR_PRIMARIA, size=9)
    t.alignment = Alignment(horizontal="center", vertical="center")
    ws.merge_cells(start_row=row, start_column=col, end_row=row, end_column=col+1)

    # valor
    v = ws.cell(row+1, col, valor)
    v.font = Font(bold=True, color=COR_SECUNDARIA, size=16)
    v.alignment = Alignment(horizontal="center", vertical="center")
    ws.merge_cells(start_row=row+1, start_column=col, end_row=row+1, end_column=col+1)

    # subtítulo
    s = ws.cell(row+2, col, subtitulo)
    s.font = Font(color="888888", size=8)
    s.alignment = Alignment(horizontal="center", vertical="center")
    ws.merge_cells(start_row=row+2, start_column=col, end_row=row+2, end_column=col+1)

    # borda externa
    borda = Side(style="medium", color=cor_borda)
    thin  = Side(style="thin",   color=cor_borda)
    for r in range(row, row+3):
        for c in range(col, col+2):
            cell = ws.cell(r, c)
            top    = borda if r == row    else thin
            bottom = borda if r == row+2  else thin
            left   = borda if c == col    else thin
            right  = borda if c == col+1  else thin
            cell.border = Border(top=top, bottom=bottom, left=left, right=right)


def set_col_width(ws, col_widths: dict):
    for col, width in col_widths.items():
        ws.column_dimensions[col].width = width


def row_style(cell, par, bold=False):
    bg = COR_LINHA_PAR if par else COR_LINHA_IMPAR
    cell.fill = PatternFill("solid", fgColor=bg)
    cell.font = Font(bold=bold, size=10)
    cell.alignment = Alignment(vertical="center")
    borda = Side(style="thin", color="CCCCCC")
    cell.border = Border(top=borda, bottom=borda, left=borda, right=borda)


# ──────────────────────────────────────────────
# 3. GERAÇÃO DE DADOS FICTÍCIOS
# ──────────────────────────────────────────────

def gerar_funcionarios(n=80):
    funcionarios = []
    for i in range(1, n+1):
        dep  = random.choice(DEPARTAMENTOS)
        cargo = random.choice(CARGOS[dep])
        admissao = date(2020, 1, 1) + timedelta(days=random.randint(0, 1800))
        salario  = round(random.uniform(2500, 18000), 2)
        ativo    = random.random() > 0.12   # ~12 % desligados
        estado   = random.choice(ESTADOS)
        funcionarios.append({
            "id": f"F{i:04d}",
            "nome": f"Colaborador {i:03d}",
            "departamento": dep,
            "cargo": cargo,
            "uf": estado,
            "admissao": admissao,
            "salario": salario,
            "ativo": "Ativo" if ativo else "Desligado",
        })
    return funcionarios


def gerar_resumo_mensal(funcionarios):
    """Gera métricas mensais simuladas com base nos funcionários."""
    total_ativos = sum(1 for f in funcionarios if f["ativo"] == "Ativo")
    folha_base   = sum(f["salario"] for f in funcionarios if f["ativo"] == "Ativo")

    resumo = []
    headcount = total_ativos
    for i, mes in enumerate(MESES):
        admissoes   = random.randint(2, 8)
        desligamentos = random.randint(1, 5)
        headcount   = headcount + admissoes - desligamentos
        turnover    = round(desligamentos / headcount * 100, 1)
        absenteismo = round(random.uniform(1.5, 5.5), 1)
        folha       = round(folha_base * (1 + i * 0.005) + random.uniform(-500, 500), 2)
        horas_extras = random.randint(50, 300)
        vagas_abertas = random.randint(3, 15)
        resumo.append({
            "mes": mes,
            "headcount": headcount,
            "admissoes": admissoes,
            "desligamentos": desligamentos,
            "turnover_pct": turnover,
            "absenteismo_pct": absenteismo,
            "folha": folha,
            "horas_extras": horas_extras,
            "vagas_abertas": vagas_abertas,
        })
    return resumo


# ──────────────────────────────────────────────
# 4. ABA "FUNCIONÁRIOS"
# ──────────────────────────────────────────────

def criar_aba_funcionarios(wb, funcionarios):
    ws = wb.create_sheet("Funcionários")
    ws.sheet_view.showGridLines = False
    ws.row_dimensions[1].height = 30

    headers = ["ID", "Nome", "Departamento", "Cargo", "UF", "Admissão", "Salário (R$)", "Status"]
    for col, h in enumerate(headers, 1):
        c = ws.cell(1, col, h)
        header_style(c)

    set_col_width(ws, {
        "A": 8, "B": 22, "C": 16, "D": 20, "E": 6, "F": 14, "G": 16, "H": 12,
    })

    for r, f in enumerate(funcionarios, 2):
        par = r % 2 == 0
        dados = [
            f["id"], f["nome"], f["departamento"], f["cargo"],
            f["uf"], f["admissao"], f["salario"], f["ativo"],
        ]
        for col, valor in enumerate(dados, 1):
            c = ws.cell(r, col, valor)
            row_style(c, par)
            if col == 6:   # data
                c.number_format = "DD/MM/YYYY"
            if col == 7:   # salário
                c.number_format = '#,##0.00'
                c.alignment = Alignment(horizontal="right", vertical="center")
            if col == 8:   # status com cor
                if valor == "Ativo":
                    c.font = Font(bold=True, color=COR_POSITIVO, size=10)
                else:
                    c.font = Font(bold=True, color=COR_NEGATIVO, size=10)
                c.alignment = Alignment(horizontal="center", vertical="center")

    # Congelar cabeçalho
    ws.freeze_panes = "A2"

    # Auto-filtro
    ws.auto_filter.ref = f"A1:H{len(funcionarios)+1}"


# ──────────────────────────────────────────────
# 5. ABA "RESUMO MENSAL"
# ──────────────────────────────────────────────

def criar_aba_resumo(wb, resumo):
    ws = wb.create_sheet("Resumo Mensal")
    ws.sheet_view.showGridLines = False
    ws.row_dimensions[1].height = 30

    headers = [
        "Mês", "Headcount", "Admissões", "Desligamentos",
        "Turnover (%)", "Absenteísmo (%)", "Folha (R$)", "H. Extras", "Vagas Abertas",
    ]
    for col, h in enumerate(headers, 1):
        c = ws.cell(1, col, h)
        header_style(c, wrap=True)

    set_col_width(ws, {
        "A": 10, "B": 12, "C": 12, "D": 16, "E": 13, "F": 16, "G": 18, "H": 11, "I": 14,
    })

    for r, m in enumerate(resumo, 2):
        par = r % 2 == 0
        dados = [
            m["mes"], m["headcount"], m["admissoes"], m["desligamentos"],
            m["turnover_pct"], m["absenteismo_pct"], m["folha"],
            m["horas_extras"], m["vagas_abertas"],
        ]
        for col, valor in enumerate(dados, 1):
            c = ws.cell(r, col, valor)
            row_style(c, par)
            if col == 5:
                c.number_format = '0.0"%"'
                c.alignment = Alignment(horizontal="center", vertical="center")
            if col == 6:
                c.number_format = '0.0"%"'
                c.alignment = Alignment(horizontal="center", vertical="center")
            if col == 7:
                c.number_format = '#,##0.00'
                c.alignment = Alignment(horizontal="right", vertical="center")

    ws.freeze_panes = "A2"


# ──────────────────────────────────────────────
# 6. ABA "DASHBOARD"
# ──────────────────────────────────────────────

def criar_aba_dashboard(wb, funcionarios, resumo):
    ws = wb.create_sheet("Dashboard", 0)   # primeira aba
    ws.sheet_view.showGridLines = False

    # Larguras das colunas (A..P)
    larguras = {
        "A": 2, "B": 14, "C": 14, "D": 2, "E": 14, "F": 14,
        "G": 2, "H": 14, "I": 14, "J": 2, "K": 14, "L": 14,
        "M": 2, "N": 14, "O": 14, "P": 2,
    }
    set_col_width(ws, larguras)

    # ── Faixa de título ──────────────────────────────────────
    ws.merge_cells("A1:P1")
    ws.row_dimensions[1].height = 8

    ws.merge_cells("A2:P3")
    title_cell = ws.cell(2, 1, "DASHBOARD DE RH  |  Exercício 2025")
    title_cell.font = Font(bold=True, color="FFFFFF", size=18)
    title_cell.fill = GradientFill(type="linear", degree=0,
                                    stop=["1F3864", "2E75B6"])
    title_cell.alignment = Alignment(horizontal="center", vertical="center")
    ws.row_dimensions[2].height = 28
    ws.row_dimensions[3].height = 8

    # ── KPIs – linha 4..6 ────────────────────────────────────
    ativos = sum(1 for f in funcionarios if f["ativo"] == "Ativo")
    deslig = sum(1 for f in funcionarios if f["ativo"] == "Desligado")
    folha_total = sum(f["salario"] for f in funcionarios if f["ativo"] == "Ativo")
    turnover_med = round(sum(m["turnover_pct"] for m in resumo) / len(resumo), 1)
    abs_med = round(sum(m["absenteismo_pct"] for m in resumo) / len(resumo), 1)
    vagas = resumo[-1]["vagas_abertas"]

    for r in range(4, 7):
        ws.row_dimensions[r].height = 22

    kpi_box(ws, 4, 2,  "HEADCOUNT ATIVO",  ativos,       "colaboradores")
    kpi_box(ws, 4, 5,  "DESLIGAMENTOS",     deslig,       "no período")
    kpi_box(ws, 4, 8,  "TURNOVER MÉDIO",    f"{turnover_med}%", "últimos 12 meses")
    kpi_box(ws, 4, 11, "ABSENTEÍSMO MÉD.", f"{abs_med}%", "últimos 12 meses")
    kpi_box(ws, 4, 14, "FOLHA MENSAL",
            f"R$ {folha_total/1000:.0f}k", "média dos ativos")

    ws.row_dimensions[7].height = 10  # espaçador

    # ── Tabela: Headcount por Departamento ───────────────────
    dep_count = {}
    dep_folha  = {}
    for f in funcionarios:
        if f["ativo"] == "Ativo":
            dep_count[f["departamento"]] = dep_count.get(f["departamento"], 0) + 1
            dep_folha[f["departamento"]]  = dep_folha.get(f["departamento"], 0) + f["salario"]

    row_ini_dep = 8
    ws.row_dimensions[row_ini_dep].height = 22
    ws.merge_cells(f"B{row_ini_dep}:F{row_ini_dep}")
    h = ws.cell(row_ini_dep, 2, "Headcount por Departamento")
    header_style(h, size=11)

    subcols = ["Departamento", "Qtd", "% do Total", "Folha (R$)", "Média Sal."]
    for i, sc in enumerate(subcols):
        c = ws.cell(row_ini_dep+1, 2+i, sc)
        header_style(c, bg=COR_SECUNDARIA, size=10)
        ws.row_dimensions[row_ini_dep+1].height = 18

    total_dep = sum(dep_count.values())
    for idx, dep in enumerate(DEPARTAMENTOS):
        r = row_ini_dep + 2 + idx
        ws.row_dimensions[r].height = 18
        par = idx % 2 == 0
        qtd  = dep_count.get(dep, 0)
        pct  = round(qtd / total_dep * 100, 1) if total_dep else 0
        folha = dep_folha.get(dep, 0)
        media = round(folha / qtd, 2) if qtd else 0

        for col, val in enumerate([dep, qtd, f"{pct}%", folha, media], 2):
            c = ws.cell(r, col, val)
            row_style(c, par)
            if col in (5, 6):
                c.number_format = '#,##0.00'
                c.alignment = Alignment(horizontal="right", vertical="center")
            if col == 4:
                c.alignment = Alignment(horizontal="center", vertical="center")

    # ── Gráfico 1: Pizza – distribuição por departamento ─────
    # Dados auxiliares na aba (colunas ocultas O-P)
    ws.cell(row_ini_dep+1, 15, "Depto").font = Font(size=8)
    ws.cell(row_ini_dep+1, 16, "Qtd").font   = Font(size=8)
    for idx, dep in enumerate(DEPARTAMENTOS):
        ws.cell(row_ini_dep+2+idx, 15, dep)
        ws.cell(row_ini_dep+2+idx, 16, dep_count.get(dep, 0))

    pie = PieChart()
    pie.title = "Distribuição por Depto"
    pie.style = 10
    pie.width  = 14
    pie.height = 12
    labels = Reference(ws, min_col=15, min_row=row_ini_dep+2,
                        max_row=row_ini_dep+1+len(DEPARTAMENTOS))
    data   = Reference(ws, min_col=16, min_row=row_ini_dep+1,
                        max_row=row_ini_dep+1+len(DEPARTAMENTOS))
    pie.add_data(data, titles_from_data=True)
    pie.set_categories(labels)
    pie.dataLabels = DataLabelList()
    pie.dataLabels.showPercent = True
    ws.add_chart(pie, "H8")

    # ── Tabela: Resumo Mensal (simplificada) ─────────────────
    row_ini_mes = row_ini_dep + 2 + len(DEPARTAMENTOS) + 2
    ws.row_dimensions[row_ini_mes].height = 22
    ws.merge_cells(f"B{row_ini_mes}:F{row_ini_mes}")
    h2 = ws.cell(row_ini_mes, 2, "Evolução Mensal – Principais Indicadores")
    header_style(h2, size=11)

    sub_mes = ["Mês", "Headcount", "Admissões", "Deslig.", "Turnover (%)"]
    for i, sc in enumerate(sub_mes):
        c = ws.cell(row_ini_mes+1, 2+i, sc)
        header_style(c, bg=COR_SECUNDARIA, size=10)
        ws.row_dimensions[row_ini_mes+1].height = 18

    for idx, m in enumerate(resumo):
        r = row_ini_mes + 2 + idx
        ws.row_dimensions[r].height = 16
        par = idx % 2 == 0
        for col, val in enumerate([
            m["mes"], m["headcount"], m["admissoes"], m["desligamentos"], m["turnover_pct"]
        ], 2):
            c = ws.cell(r, col, val)
            row_style(c, par)
            if col == 6:
                c.number_format = '0.0"%"'
                c.alignment = Alignment(horizontal="center", vertical="center")

    # ── Gráfico 2: Linha – Headcount ao longo dos meses ──────
    row_graf = row_ini_mes + 1
    col_graf_mes  = 15
    col_graf_hc   = 16
    col_graf_turn = 17
    ws.cell(row_graf, col_graf_mes,  "Mês")
    ws.cell(row_graf, col_graf_hc,   "Headcount")
    ws.cell(row_graf, col_graf_turn, "Turnover %")
    for idx, m in enumerate(resumo):
        ws.cell(row_graf+1+idx, col_graf_mes,  m["mes"])
        ws.cell(row_graf+1+idx, col_graf_hc,   m["headcount"])
        ws.cell(row_graf+1+idx, col_graf_turn, m["turnover_pct"])

    line = LineChart()
    line.title  = "Headcount x Turnover"
    line.style  = 10
    line.y_axis.title = "Headcount"
    line.x_axis.title = "Mês"
    line.width  = 22
    line.height = 13

    cats  = Reference(ws, min_col=col_graf_mes, min_row=row_graf+1,
                       max_row=row_graf+len(resumo))
    hc    = Reference(ws, min_col=col_graf_hc, min_row=row_graf,
                       max_row=row_graf+len(resumo))
    turn  = Reference(ws, min_col=col_graf_turn, min_row=row_graf,
                       max_row=row_graf+len(resumo))
    line.add_data(hc,   titles_from_data=True)
    line.add_data(turn, titles_from_data=True)
    line.set_categories(cats)
    line.series[0].graphicalProperties.line.solidFill = COR_SECUNDARIA
    line.series[1].graphicalProperties.line.solidFill = COR_DESTAQUE

    ws.add_chart(line, f"H{row_ini_mes}")

    # ── Gráfico 3: Barras – Folha mensal ─────────────────────
    row_graf2 = row_graf + len(resumo) + 2
    ws.cell(row_graf2, col_graf_mes, "Mês")
    ws.cell(row_graf2, col_graf_hc,  "Folha (R$)")
    for idx, m in enumerate(resumo):
        ws.cell(row_graf2+1+idx, col_graf_mes, m["mes"])
        ws.cell(row_graf2+1+idx, col_graf_hc,  m["folha"])

    bar = BarChart()
    bar.type   = "col"
    bar.style  = 10
    bar.title  = "Folha de Pagamento Mensal"
    bar.y_axis.title = "R$"
    bar.x_axis.title = "Mês"
    bar.width  = 22
    bar.height = 13

    cats2 = Reference(ws, min_col=col_graf_mes, min_row=row_graf2+1,
                       max_row=row_graf2+len(resumo))
    vals2 = Reference(ws, min_col=col_graf_hc, min_row=row_graf2,
                       max_row=row_graf2+len(resumo))
    bar.add_data(vals2, titles_from_data=True)
    bar.set_categories(cats2)
    bar.series[0].graphicalProperties.solidFill = COR_SECUNDARIA

    anchor_bar = f"B{row_ini_mes + len(resumo) + 4}"
    ws.add_chart(bar, anchor_bar)

    # Ocultar colunas auxiliares (M..P)
    for col in ["M", "N", "O", "P"]:
        ws.column_dimensions[col].hidden = True

    ws.freeze_panes = "B4"


# ──────────────────────────────────────────────
# 7. EXECUÇÃO PRINCIPAL
# ──────────────────────────────────────────────

def main():
    wb = Workbook()
    # Remove aba padrão
    wb.remove(wb.active)

    funcionarios = gerar_funcionarios(80)
    resumo       = gerar_resumo_mensal(funcionarios)

    criar_aba_dashboard(wb, funcionarios, resumo)
    criar_aba_funcionarios(wb, funcionarios)
    criar_aba_resumo(wb, resumo)

    nome_arquivo = "dashboard_rh_2025.xlsx"
    wb.save(nome_arquivo)
    print(f"✅  Arquivo '{nome_arquivo}' gerado com sucesso!")
    print(f"    • Aba 'Dashboard'     : KPIs + 3 gráficos")
    print(f"    • Aba 'Funcionários'  : {len(funcionarios)} colaboradores")
    print(f"    • Aba 'Resumo Mensal' : 12 meses de indicadores")


if __name__ == "__main__":
    main()
