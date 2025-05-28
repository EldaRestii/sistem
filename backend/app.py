from flask import Flask, request, jsonify, send_from_directory
import pickle
import pandas as pd
import matplotlib.pyplot as plt
import os
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app)

model_path = 'model/model_sayur.pkl'
with open(model_path, 'rb') as f:
    model = pickle.load(f)

@app.route('/predict', methods=['GET', 'POST'])
def predict():
    if request.method == 'POST':
        data = request.get_json()
        komoditas = data.get('Komoditas')
        tanggal_input = data.get('Tanggal')
    else:
        komoditas = request.args.get('Komoditas')
        tanggal_input = request.args.get('Tanggal')

    if not komoditas or not tanggal_input:
        return jsonify({'error': 'Parameter komoditas dan tanggal wajib diisi'}), 400

    # Konversi dan format ulang tanggal
    tanggal_dt = pd.to_datetime(tanggal_input)
    tanggal_indo = tanggal_dt.strftime('%d-%m-%Y')  # Format DD-MM-YYYY

    fitur_df = pd.DataFrame({
        'Tanggal': [tanggal_dt],
        'Komoditas': [komoditas]
    })

    # Prediksi harga
    pred_harga = model.predict(fitur_df)[0]
    harga_sebelumnya = pred_harga - 100  # Dummy data

    trend = 'Naik' if pred_harga > harga_sebelumnya else 'Turun'

    # Simpan grafik
    plt.figure()
    plt.plot([0, 1], [harga_sebelumnya, pred_harga], marker='o')
    plt.xticks([0, 1], ['Sebelumnya', 'Prediksi'])
    plt.ylabel('Harga')
    plt.title(f'Trend Harga: {trend}')
    plt.grid(True)
    plot_path = os.path.join('static', 'plot.png')
    plt.savefig(plot_path)
    plt.close()

    return jsonify({
        'komoditas': komoditas,
        'tanggal': tanggal_indo,  # Tanggal yang sudah diformat
        'harga_prediksi': round(pred_harga, 2),
        'trend': trend,
        'plot_url': '/plot'
    })

@app.route('/plot')
def plot():
    return send_from_directory('static', 'plot.png')

if __name__ == '__main__':
    app.run(debug=True)
