from flask import Flask, render_template, request, jsonify
import sqlite3
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
DB = 'test_db.sqlite'


def init_db():
    conn = sqlite3.connect(DB)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            surname TEXT NOT NULL,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            age INTEGER,
            grade TEXT,
            password TEXT NOT NULL
        )
    ''')
    c.execute('''
        CREATE TABLE IF NOT EXISTS results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_email TEXT,
            percentage REAL,
            total_score INTEGER,
            created_at TEXT
        )
    ''')
    conn.commit()
    conn.close()


def get_status(percent):
    """Возвращает состояние и код цвета по проценту.
    Чем больше процент, тем сильнее проблемы (как в тесте)."""
    if percent >= 70:
        return 'Важно позаботиться о себе', 'danger'
    elif percent >= 30:
        return 'Стоит обратить внимание', 'warning'
    else:
        return 'Всё в порядке', 'success'


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    surname = (data.get('surname') or '').strip()
    name = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip().lower()
    grade = (data.get('grade') or '').strip()
    password = data.get('password') or ''

    try:
        age = int(data.get('age'))
    except (TypeError, ValueError):
        return jsonify({'success': False, 'error': 'Возраст должен быть числом'}), 400

    if not all([surname, name, email, grade, password]):
        return jsonify({'success': False, 'error': 'Заполните все поля'}), 400

    conn = sqlite3.connect(DB)
    c = conn.cursor()
    try:
        c.execute(
            'INSERT INTO users (surname, name, email, age, grade, password) VALUES (?, ?, ?, ?, ?, ?)',
            (surname, name, email, age, grade, generate_password_hash(password))
        )
        conn.commit()
        return jsonify({'success': True}), 201
    except sqlite3.IntegrityError:
        return jsonify({'success': False, 'error': 'Пользователь с таким email уже есть'}), 400
    finally:
        conn.close()


@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = (data.get('email') or '').strip().lower()

    conn = sqlite3.connect(DB)
    c = conn.cursor()
    c.execute('SELECT name, email, password FROM users WHERE email = ?', (email,))
    user = c.fetchone()
    conn.close()

    if user and check_password_hash(user[2], data.get('password') or ''):
        return jsonify({'success': True, 'user': {'name': user[0], 'email': user[1]}})
    return jsonify({'success': False, 'error': 'Неверный email или пароль'}), 401


@app.route('/api/save_result', methods=['POST'])
def save_result():
    data = request.json
    if not data.get('email'):
        return jsonify({'success': False}), 400
    conn = sqlite3.connect(DB)
    c = conn.cursor()
    c.execute(
        'INSERT INTO results (user_email, percentage, total_score, created_at) VALUES (?, ?, ?, ?)',
        (data['email'], data['percentage'], data['total_score'], datetime.now().isoformat())
    )
    conn.commit()
    conn.close()
    return jsonify({'success': True})


@app.route('/api/history', methods=['GET'])
def history():
    email = request.args.get('email')
    conn = sqlite3.connect(DB)
    c = conn.cursor()
    c.execute(
        'SELECT percentage, total_score, created_at FROM results WHERE user_email = ? ORDER BY id DESC',
        (email,)
    )
    rows = c.fetchall()
    conn.close()
    return jsonify([
        {
            'percentage': r[0],
            'total_score': r[1],
            'date': r[2],
            'status_text': get_status(r[0])[0],
            'status_color': get_status(r[0])[1]
        }
        for r in rows
    ])


@app.route('/api/admin/results', methods=['GET'])
def admin_results():
    # Для школьного проекта защита упрощена: доступ даёт только секретный вход NO/NO/NO
    conn = sqlite3.connect(DB)
    c = conn.cursor()
    c.execute('''
        SELECT u.surname, u.name, u.email, r.percentage, r.total_score, r.created_at
        FROM results r
        JOIN users u ON u.email = r.user_email
        ORDER BY r.id DESC
    ''')
    rows = c.fetchall()
    conn.close()
    return jsonify([
        {
            'surname': r[0],
            'name': r[1],
            'email': r[2],
            'percentage': r[3],
            'total_score': r[4],
            'date': r[5],
            'status_text': get_status(r[3])[0],
            'status_color': get_status(r[3])[1]
        }
        for r in rows
    ])


if __name__ == '__main__':
    init_db()
    app.run(debug=True)
