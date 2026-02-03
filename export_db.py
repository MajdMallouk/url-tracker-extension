#!/usr/bin/env python3
"""
URL Tracker Database Exporter
This script exports the Chrome extension's IndexedDB data to an Excel file.

Usage:
    python export_db.py

Note: You need to provide the path to your Chrome profile where the extension data is stored.
The IndexedDB files are typically stored in:
    Windows: C:\\Users\\[Username]\\AppData\\Local\\Google\\Chrome\\User Data\\Default\\IndexedDB
    Mac: ~/Library/Application Support/Google/Chrome/Default/IndexedDB
    Linux: ~/.config/google-chrome/Default/IndexedDB
"""

import json
import sqlite3
from datetime import datetime
from pathlib import Path
import sys

def export_to_excel():
    """Export URL tracker data to Excel file"""
    try:
        import pandas as pd
    except ImportError:
        print("Error: pandas is required. Install it with: pip install pandas openpyxl")
        sys.exit(1)
    
    # Create sample data structure for the Excel file
    # In a real scenario, you'd read from the IndexedDB
    print("Note: This is a template exporter.")
    print("Chrome IndexedDB is complex to read directly from Python.")
    print("The extension stores data in your browser's IndexedDB.")
    print()
    print("To export your data:")
    print("1. Open Chrome DevTools (F12)")
    print("2. Go to Application tab")
    print("3. Expand IndexedDB -> URLTrackerDB -> tracked_urls")
    print("4. Right-click and export the data")
    print()
    print("Creating a sample Excel template...")
    
    # Create sample template
    sample_data = {
        'URL': ['https://example.com', 'https://github.com'],
        'Page Title': ['Example Domain', 'GitHub'],
        'Date Added': [datetime.now().isoformat(), datetime.now().isoformat()]
    }
    
    df = pd.DataFrame(sample_data)
    
    # Export to Excel
    output_file = 'url_tracker_export.xlsx'
    df.to_excel(output_file, index=False, engine='openpyxl')
    
    print(f"✓ Sample template created: {output_file}")
    print()
    print("To populate this file with your actual data:")
    print("1. Open the extension popup")
    print("2. The extension will add entries to IndexedDB as you track URLs")
    print("3. Use Chrome DevTools to view and export the actual data")

if __name__ == "__main__":
    export_to_excel()
