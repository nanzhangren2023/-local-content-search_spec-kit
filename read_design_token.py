import openpyxl
import json

wb = openpyxl.load_workbook('C:/Users/z00564819/Downloads/华为云&合营云_Design Token.xlsx')
sheets = ['颜色', '圆角', '阴影', '间距', '字体字号', '透明度', '尺寸']

for name in sheets:
    ws = wb[name]
    print(f'\n### {name}')
    rows = list(ws.rows)
    for row in rows[:25]:
        values = [cell.value for cell in row]
        if any(v for v in values):
            print(values)