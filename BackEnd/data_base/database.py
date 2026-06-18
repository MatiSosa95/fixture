import pymysql
import os
from dotenv import load_dotenv

load_dotenv()  # <--- DEBE ESTAR ESTA LÍNEA

connection = pymysql.connect(
    host=os.getenv('DB_HOST', 'localhost'),
    user=os.getenv('DB_USER', 'root'),
    password=os.getenv('DB_PASSWORD', ''),
    database=os.getenv('DB_NAME', 'FUTDATA')
)

cursor = connection.cursor()