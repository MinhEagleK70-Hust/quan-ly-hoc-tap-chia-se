@echo off
chcp 65001 >nul
cd /d "%~dp0"
python -X utf8 cong-cu\an_toan.py khoi-phuc
pause
