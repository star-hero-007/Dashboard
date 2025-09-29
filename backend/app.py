from flask import Flask, jsonify
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

EXCEL_FILE = "focus-serve-main/backend/sample_incident_data.xlsx"  # put your Excel file here


def load_data():
    if not os.path.exists(EXCEL_FILE):
        print(f"File {EXCEL_FILE} not found.")
        return pd.DataFrame()

    df = pd.read_excel(EXCEL_FILE)
    print(df.columns)
    # Ensure datetime
    df['createdAt'] = pd.to_datetime(
        df['Date opened'].astype(str) + ' ' + df['Time opened'].astype(str),
        errors='coerce',
        dayfirst=True
    )

    # Normalize status
    status_map = {
        'Closed': 'resolved',
        'Resolved': 'resolved',
        'Open': 'pending'
    }
    df['status'] = df['Ticket status'].map(status_map).fillna('inProgress')

    # Normalize severity -> priority
    priority_map = {
        'Low': 'low',
        'Medium': 'medium',
        'High': 'high',
        'Urgent': 'urgent'
    }
    df['priority'] = df['Severity'].map(priority_map).fillna('low')

    return df


@app.route('/api/dashboard/stats')
def get_dashboard_stats():
    df = load_data()
    if df.empty:
        return jsonify({
            'totalRequests': 0,
            'resolvedRequests': 0,
            'pendingRequests': 0,
            'urgentRequests': 0
        })

    total = len(df)
    resolved = (df['status'] == 'resolved').sum()
    pending = (df['status'] == 'pending').sum()
    urgent = (df['priority'] == 'urgent').sum()

    return jsonify({
        'totalRequests': int(total),
        'resolvedRequests': int(resolved),
        'pendingRequests': int(pending),
        'urgentRequests': int(urgent)
    })


@app.route('/api/analytics/categories')
def get_category_data():
    print("Fetching category data...")
    df = load_data()
    if df.empty:
        return jsonify([])

    counts = df['Category'].value_counts().reset_index()
    counts.columns = ['name', 'value']

    # Assign fixed colors (expand if more categories appear)
    palette = [
        'hsl(217, 91%, 60%)',
        'hsl(250, 85%, 60%)',
        'hsl(270, 75%, 65%)',
        'hsl(142, 76%, 36%)',
        'hsl(38, 92%, 50%)',
        'hsl(204, 86%, 53%)',
        'hsl(348, 100%, 61%)'
    ]
    counts['color'] = [palette[i % len(palette)] for i in range(len(counts))]
    print(counts.to_dict(orient='records'))
    return jsonify(counts.to_dict(orient='records'))


@app.route('/api/analytics/trends')
def get_trend_data():
    df = load_data()
    if df.empty:
        return jsonify([])

    df['week'] = df['createdAt'].dt.strftime('%Y-%U')

    weekly_new = df.groupby('week').size().reset_index(name='newRequests')
    weekly_resolved = df[df['status'] == 'resolved'].groupby('week').size().reset_index(name='resolvedRequests')

    merged = pd.merge(weekly_new, weekly_resolved, on='week', how='left').fillna(0)
    merged['resolvedRequests'] = merged['resolvedRequests'].astype(int)

    # Format label as "Week X"
    merged['date'] = ['Week ' + str(i + 1) for i in range(len(merged))]

    return jsonify(merged[['date', 'newRequests', 'resolvedRequests']].to_dict(orient='records'))


@app.route('/api/analytics/status')
def get_status_data():
    df = load_data()
    if df.empty:
        return jsonify([])

    df['month'] = df['createdAt'].dt.strftime('%b')

    grouped = df.groupby(['month', 'status']).size().reset_index(name='count')

    months = df['month'].unique()
    result = []
    for m in months:
        resolved = grouped[(grouped['month'] == m) & (grouped['status'] == 'resolved')]['count'].sum()
        pending = grouped[(grouped['month'] == m) & (grouped['status'] == 'pending')]['count'].sum()
        in_progress = grouped[(grouped['month'] == m) & (grouped['status'] == 'inProgress')]['count'].sum()

        result.append({
            'month': m,
            'resolved': int(resolved),
            'pending': int(pending),
            'inProgress': int(in_progress)
        })

    return jsonify(result)


if __name__ == '__main__':
    app.run(debug=True) 
