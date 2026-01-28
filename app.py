from flask import Flask, render_template, request, jsonify
import sqlite3

app = Flask(__name__)

def db_conn():
    return sqlite3.connect("tasks.db")

@app.route("/")
def home():
    return render_template("index.html")

# READ
@app.route("/tasks", methods=["GET"])
def get_tasks():
    conn = db_conn()
    tasks = conn.execute("SELECT * FROM tasks").fetchall()
    conn.close()
    return jsonify(tasks)

# CREATE
@app.route("/tasks", methods=["POST"])
def add_task():
    data = request.get_json()
    task = data.get("task")

    if not task:
        return {"error": "Task empty"}, 400

    conn = db_conn()
    conn.execute("INSERT INTO tasks (task) VALUES (?)", (task,))
    conn.commit()
    conn.close()
    return {"message": "Task added"}

# UPDATE
@app.route("/tasks/<int:id>", methods=["PUT"])
def update_task(id):
    conn = db_conn()
    conn.execute("UPDATE tasks SET completed = 1 WHERE id=?", (id,))
    conn.commit()
    conn.close()
    return {"message": "Updated"}

# DELETE
@app.route("/tasks/<int:id>", methods=["DELETE"])
def delete_task(id):
    conn = db_conn()
    conn.execute("DELETE FROM tasks WHERE id=?", (id,))
    conn.commit()
    conn.close()
    return {"message": "Deleted"}

if __name__ == "__main__":
    app.run(debug=True)
