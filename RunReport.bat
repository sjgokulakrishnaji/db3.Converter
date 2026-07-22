@echo off

sqlcmd -S DESKTOP-BP3UBTE\SQL -d ReportDB -E -Q "EXEC dbo.usp_GetLoggedProcessValue"