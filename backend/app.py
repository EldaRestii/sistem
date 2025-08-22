from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import pandas as pd
import numpy as np
import os
import matplotlib.pyplot as plt
import datetime
from tensorflow.keras.models import load_model
from sklearn.preprocessing import MinMaxScaler
import joblib

# Optional: Disable oneDNN warning from TensorFlow
os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'

app = Flask(__name__)
CORS(app)

# Load model LSTM
model = load_model("model/model_harga.h5", compile=False)

# Kolom input model
fitur_model = ['Cabe Merah', 'Kentang', 'Kol', 'Tomat', 'Wortel',
               'Suhu Rata-rata', 'Curah Hujan', 'Kelembapan Rata-rata']

# Load data historis
original_df = pd.read_csv("model/HargaSayuran_pivoted.csv", parse_dates=["Tanggal"])

# Validasi kolom
expected_columns = ['Tanggal'] + fitur_model
if list(original_df.columns) != expected_columns:
    raise ValueError("Kolom dalam file HargaSayuran.csv tidak sesuai.")

# Load scaler
scaler = joblib.load("model/scaler_sayur.pkl")

# Mapping komoditas dan cuaca
komoditas_mapping = { "Cabe Merah": 0, "Kentang": 1, "Kol": 2, "Tomat": 3, "Wortel": 4 }
cuaca_mapping = { "Berawan": 0, "Hujan": 1, "Panas": 2 }

# Preprocessing input sequence
def preprocess_input(tanggal, rr, ss, cuaca_label):
    tanggal_dt = datetime.datetime.strptime(tanggal, "%Y-%m-%d")
    start_date = tanggal_dt - datetime.timedelta(days=7)
    data = original_df[(original_df['Tanggal'] >= start_date) & (original_df['Tanggal'] < tanggal_dt)].copy()

    if len(data) < 7:
        raise ValueError("Data historis kurang dari 7 hari. Pilih tanggal setelah {}.".format(
            (original_df["Tanggal"].min() + datetime.timedelta(days=7)).strftime("%Y-%m-%d")
        ))

    data_seq = data[fitur_model].values
    scaled_seq = scaler.transform(data_seq)

    dummy_input = np.zeros(len(fitur_model))
    dummy_input[-3] = rr
    dummy_input[-2] = ss
    dummy_input[-1] = cuaca_label

    dummy_scaled = scaler.transform([dummy_input])[0]
    combined_seq = np.vstack([scaled_seq[1:], dummy_scaled])
    input_seq = np.expand_dims(combined_seq, axis=0)

    return input_seq, data

# Generate plot
def generate_plot(komoditas, harga_sebelumnya, pred_price):
    plt.figure(figsize=(5, 3))
    plt.plot([0, 1], [harga_sebelumnya, pred_price], marker='o')
    plt.xticks([0, 1], ['Sebelumnya', 'Prediksi'])
    plt.ylabel('Harga (Rp)')
    plt.title(f'Prediksi Harga {komoditas}')
    plt.grid(True)
    os.makedirs("static", exist_ok=True)
    plt.savefig("static/plot.png")
    plt.close()

# Endpoint health check
@app.route('/', methods=['GET'])
def home():
    return "API Prediksi Harga Sayuran Aktif!"

# Endpoint prediksi
@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json(force=True)
        tanggal = data.get('tanggal')
        komoditas = data.get('komoditas')
        rr = float(data.get('rr', 0))
        ss = float(data.get('ss', 0))
        cuaca = data.get('cuaca', '')

        if not tanggal or not komoditas or cuaca == '':
            return jsonify({"error": "Tanggal, komoditas, RR, SS, dan Cuaca wajib diisi."}), 400

        if komoditas not in komoditas_mapping:
            return jsonify({"error": "Komoditas tidak valid."}), 400

        if cuaca not in cuaca_mapping:
            return jsonify({"error": "Cuaca tidak valid."}), 400

        if rr < 0 or ss < 0:
            return jsonify({"error": "Nilai RR dan SS tidak boleh negatif."}), 400

        cuaca_label = cuaca_mapping[cuaca]
        input_seq, last_data = preprocess_input(tanggal, rr, ss, cuaca_label)
        prediction = model.predict(input_seq)[0]

        index_komoditas = komoditas_mapping[komoditas]
        dummy = np.zeros(len(fitur_model))
        dummy[index_komoditas] = prediction[index_komoditas]
        inv_pred = scaler.inverse_transform([dummy])[0]
        pred_price = inv_pred[index_komoditas]

        harga_sebelumnya = last_data[komoditas].values[-1]
        trend = "Naik" if pred_price > harga_sebelumnya else "Turun"

        generate_plot(komoditas, harga_sebelumnya, pred_price)

        return jsonify({
            "komoditas": komoditas,
            "tanggal": tanggal,
            "trend": trend,
            "harga_sebelumnya": round(harga_sebelumnya, 2),
            "prediksi_harga": round(pred_price, 2),
            "plot_url": "/plot"
        })

    except ValueError as ve:
        return jsonify({"error": str(ve)}), 400
    except Exception as e:
        print("Error backend:", str(e))
        return jsonify({"error": "Terjadi kesalahan saat prediksi."}), 500

# Endpoint forecast
@app.route('/forecast', methods=['POST'])
def forecast():
    try:
        data = request.get_json(force=True)
        tanggal_akhir = data.get('tanggal')
        komoditas = data.get('komoditas')
        rr = float(data.get('rr', 0))
        ss = float(data.get('ss', 0))
        cuaca = data.get('cuaca', '')

        if not tanggal_akhir or not komoditas or cuaca == '':
            return jsonify({"error": "Tanggal, komoditas, RR, SS, dan Cuaca wajib diisi."}), 400

        if komoditas not in komoditas_mapping:
            return jsonify({"error": "Komoditas tidak valid."}), 400

        if cuaca not in cuaca_mapping:
            return jsonify({"error": "Cuaca tidak valid."}), 400

        if rr < 0 or ss < 0:
            return jsonify({"error": "Nilai RR dan SS tidak boleh negatif."}), 400

        cuaca_label = cuaca_mapping[cuaca]
        tanggal_target = datetime.datetime.strptime(tanggal_akhir, "%Y-%m-%d")
        last_known_date = original_df["Tanggal"].max()

        input_data = original_df[original_df["Tanggal"] <= last_known_date].copy().sort_values(by="Tanggal")
        if len(input_data) < 7:
            return jsonify({"error": "Data historis kurang dari 7 hari."}), 400

        window = scaler.transform(input_data[fitur_model].values[-7:])
        hasil_forecast = []
        current_date = last_known_date + datetime.timedelta(days=1)

        while current_date <= tanggal_target:
            dummy_input = np.zeros(len(fitur_model))
            dummy_input[-3] = rr
            dummy_input[-2] = ss
            dummy_input[-1] = cuaca_label

            dummy_scaled = scaler.transform([dummy_input])[0]
            combined_seq = np.vstack([window[1:], dummy_scaled])
            input_seq = np.expand_dims(combined_seq, axis=0)

            pred = model.predict(input_seq)[0]
            dummy = np.zeros(len(fitur_model))
            dummy[komoditas_mapping[komoditas]] = pred[komoditas_mapping[komoditas]]
            inv_pred = scaler.inverse_transform([dummy])[0]
            harga_pred = float(inv_pred[komoditas_mapping[komoditas]])

            hasil_forecast.append({
                "tanggal": current_date.strftime("%Y-%m-%d"),
                "harga_prediksi": round(harga_pred, 2)
            })

            next_input = dummy_input.copy()
            next_input[komoditas_mapping[komoditas]] = harga_pred
            next_scaled = scaler.transform([next_input])[0]
            window = np.vstack([window[1:], next_scaled])
            current_date += datetime.timedelta(days=1)

        return jsonify({
            "komoditas": komoditas,
            "forecast": hasil_forecast
        })

    except Exception as e:
        print("Forecast error:", str(e))
        return jsonify({"error": "Terjadi kesalahan saat prediksi forecast."}), 500

@app.route('/plot', methods=['GET'])
def get_plot():
    return send_from_directory('static', 'plot.png')

if __name__ == '__main__':
    app.run(debug=True)
