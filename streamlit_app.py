"""
EXLPraxis.ai — Streamlit deployment wrapper.

The prototype itself is a React/Vite single-page app. This file does not
re-implement it in Python; it embeds the prebuilt, fully self-contained
single-file bundle (dist-single/index.html — all JS, CSS and fonts inlined)
inside a full-bleed Streamlit component so it can be hosted on Streamlit
Community Cloud.

To refresh the embedded bundle after changing the React source:
    npm install
    npm run build:single      # regenerates dist-single/index.html
Then commit dist-single/index.html and redeploy.
"""

from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(
    page_title="EXLPraxis.ai — Enterprise Context Layer",
    page_icon="🟠",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Strip Streamlit chrome and padding so the prototype renders edge-to-edge.
st.markdown(
    """
    <style>
      #MainMenu, header[data-testid="stHeader"], [data-testid="stToolbar"],
      [data-testid="stDecoration"], footer { display: none !important; }
      .stApp { background: #0B0B0F; }
      [data-testid="stAppViewContainer"] { overflow: hidden; padding-top: 0 !important; }
      /* zero out every layer of default padding/margin so the embed is full-bleed */
      [data-testid="stMain"] { padding: 0 !important; }
      [data-testid="stMainBlockContainer"],
      .stMainBlockContainer,
      .block-container {
        padding: 0 !important;
        margin: 0 !important;
        max-width: 100% !important;
      }
      [data-testid="stVerticalBlock"] { gap: 0 !important; }
      [data-testid="stElementContainer"],
      [data-testid="element-container"] { margin: 0 !important; }
      iframe {
        width: 100% !important;
        height: 100vh !important;
        border: none !important;
        display: block;
      }
    </style>
    """,
    unsafe_allow_html=True,
)

BUNDLE = Path(__file__).parent / "dist-single" / "index.html"

if not BUNDLE.exists():
    st.error(
        "Prototype bundle not found. Build it with `npm install && "
        "npm run build:single`, then commit `dist-single/index.html`."
    )
else:
    components.html(BUNDLE.read_text(encoding="utf-8"), height=1000, scrolling=True)
