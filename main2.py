"""
AI‑Based Grocery Inventory Management App
----------------------------------------

This Streamlit application implements the capstone project described by the
user.  It allows people to upload pictures of all sides of a product
(for example, the front, back, left and right sides of a box or bottle) and
uses Google's Gemini multimodal model to extract the product name,
product category and expiry date from the images.  If a product is a
medicine, the app lets the user specify how many units are in the package
and how many units they consume per day.  Based on that information the
application predicts when the medicine supply will be exhausted and
displays an alert a few days beforehand.  For all items the app
calculates how many days remain until the expiry date and warns the
user when an item is close to expiring.  Inventory items are kept in
memory using Streamlit’s session state.

The code below is written as a single Python file which can be run
directly with Streamlit.  Before running the script make sure you
have installed the required packages (see the note at the bottom of
this file).

IMPORTANT: This script uses a Gemini API key provided by the user.
The key is treated as a sensitive credential.  For safety you may
store it as an environment variable named ``GEMINI_API_KEY`` instead of
hard‑coding it into the script.  If the environment variable is not
set the script will fall back to using the constant defined below.

"""

import datetime
import json
import os
from typing import Any, Dict, List, Optional

import pandas as pd
import streamlit as st
from dateutil import parser as date_parser
from PIL import Image

try:
    import google.generativeai as genai
except ImportError:
    raise ImportError(
        "The 'google-generativeai' package is not installed. "
        "Install it with `pip install google-generativeai` before running this app."
    )

def inject_custom_css() -> None:
    """Inject custom CSS and external stylesheets to style the Streamlit app.

    This function defines CSS variables and component styles inspired by
    the provided ``groceryindex.html`` design.  It also loads the
    Inter font and Font Awesome icons so that headings, buttons and
    alerts look similar to the original HTML template.  The CSS is
    inserted into the page using ``st.markdown`` with
    ``unsafe_allow_html=True``.
    """
    css = """
    <style>
    :root {
        --primary: #6C63FF;
        --primary-light: #8B85FF;
        --secondary: #FF6584;
        --dark: #2D3748;
        --light: #F7FAFC;
        --gray: #E2E8F0;
        --success: #48BB78;
        --warning: #ED8936;
        --danger: #F56565;
        --text: #4A5568;
        --text-light: #718096;
    }
    body {
        background-color: #F8F9FA;
        color: var(--text);
        font-family: 'Inter', sans-serif;
    }
    .hero {
        padding: 4rem 0;
        background: linear-gradient(135deg, #F8F9FA 0%, #E9ECEF 100%);
        border-radius: 0 0 1rem 1rem;
        margin-bottom: 2rem;
    }
    .hero-content {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 2rem;
    }
    .hero-text {
        flex: 1;
    }
    .hero-image {
        flex: 1;
        text-align: center;
    }
    .hero-image img {
        max-width: 100%;
        border-radius: 0.75rem;
        box-shadow: 0 1rem 2rem rgba(0,0,0,0.1);
    }
    h1 {
        font-size: 2.5rem;
        font-weight: 700;
        color: var(--dark);
        margin-bottom: 1rem;
    }
    .btn {
        display: inline-block;
        padding: 0.75rem 1.5rem;
        border-radius: 0.5rem;
        font-weight: 600;
        text-decoration: none;
        font-size: 1rem;
        margin-right: 1rem;
        border: none;
        cursor: pointer;
    }
    .btn-primary {
        background-color: var(--primary);
        color: white;
    }
    .btn-primary:hover {
        background-color: var(--primary-light);
    }
    .btn-outline {
        background-color: transparent;
        color: var(--primary);
        border: 2px solid var(--primary);
    }
    .btn-outline:hover {
        background-color: var(--primary);
        color: white;
    }
    .features {
        padding: 2rem 0;
    }
    .section-title {
        text-align: center;
        margin-bottom: 2rem;
    }
    .section-title h2 {
        font-size: 2rem;
        color: var(--dark);
        margin-bottom: 0.5rem;
    }
    .section-title p {
        color: var(--text-light);
        max-width: 600px;
        margin: 0 auto;
    }
    .features-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1.5rem;
        margin-top: 2rem;
    }
    .feature-card {
        background-color: white;
        border-radius: 0.75rem;
        padding: 1.5rem;
        box-shadow: 0 0.5rem 1.5rem rgba(0,0,0,0.05);
        transition: transform 0.3s, box-shadow 0.3s;
        text-align: center;
    }
    .feature-card:hover {
        transform: translateY(-0.25rem);
        box-shadow: 0 1rem 2.5rem rgba(0,0,0,0.1);
    }
    .feature-icon {
        width: 3rem;
        height: 3rem;
        border-radius: 0.75rem;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 1rem auto;
        color: white;
        font-size: 1.5rem;
    }
    .feature-icon.ai { background-color: var(--primary); }
    .feature-icon.vision { background-color: var(--secondary); }
    .feature-icon.alert { background-color: var(--success); }
    .feature-title {
        font-size: 1.2rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        color: var(--dark);
    }
    .feature-desc {
        color: var(--text-light);
        font-size: 0.9rem;
    }
    .alert-container {
        margin-top: 2rem;
    }
    .alert-card {
        display: flex;
        align-items: center;
        background-color: white;
        border-radius: 0.75rem;
        padding: 1rem;
        box-shadow: 0 0.5rem 1.5rem rgba(0,0,0,0.05);
        margin-bottom: 1rem;
    }
    .alert-icon {
        width: 2.5rem;
        height: 2.5rem;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 1rem;
        font-size: 1.25rem;
        color: white;
    }
    .alert-warning { background-color: var(--warning); }
    .alert-danger { background-color: var(--danger); }
    .alert-success { background-color: var(--success); }
    .alert-content {
        flex: 1;
    }
    .alert-title {
        font-weight: 600;
        margin-bottom: 0.25rem;
        color: var(--dark);
    }
    .alert-text {
        color: var(--text-light);
        font-size: 0.9rem;
    }
    </style>
    <!-- Import fonts and icons -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    """
    st.markdown(css, unsafe_allow_html=True)

# -----------------------------------------------------------------------------
# Configuration
#
# Store your Gemini API key securely.  The code attempts to read the key
# from the environment variable 'GEMINI_API_KEY'.  If that isn't set,
# it falls back to the constant below.  Replace the fallback value with
# the key supplied by the user if you prefer to hard‑code it.  Be aware
# that hard‑coding secrets in source code is generally discouraged.
# -----------------------------------------------------------------------------

# Fallback key – replace this with your own if environment variable isn't set.
_DEFAULT_GEMINI_API_KEY = "AIzaSyC0CKh_5QrhRsNr0U3nsvJIIk0DpKCZWuQ"

def get_api_key() -> str:
    """Retrieve the Gemini API key from the environment or fallback constant.

    Returns
    -------
    str
        The API key used to authenticate requests to the Gemini API.
    """
    return os.environ.get("GEMINI_API_KEY", _DEFAULT_GEMINI_API_KEY)


@st.cache_resource(show_spinner=False)
def load_model(api_key: str):
    """Configure the Gemini API and return a model instance.

    Parameters
    ----------
    api_key : str
        A valid API key for the Gemini API.

    Returns
    -------
    genai.GenerativeModel
        An initialized generative model capable of processing images.

    Notes
    -----
    As of August 2025 the earlier ``gemini‑pro‑vision`` model has been
    deprecated.  Using it with the V1beta API returns a 404 error as
    documented by the Google AI community when "Gemini 1.0 Pro Vision"
    was retired【978591254120547†L44-L53】.  The stable multimodal models
    available through the public Gemini API are now part of the 2.5
    family.  Here we instantiate the ``gemini‑2.5‑flash`` model which
    supports images, video and audio inputs and outputs text.  See the
    official quickstart for an example of calling ``generate_content``
    with this model【413029285998437†L330-L345】.  If you require
    stronger reasoning you can substitute ``gemini‑2.5‑pro``.
    """
    # Configure the client with the API key.  This call is safe to run
    # multiple times; internal caching prevents redundant work.
    genai.configure(api_key=api_key)
    # Use the 2.5 Flash model for multimodal inputs.  The model name
    # should match the stable identifier shown in the Gemini models
    # documentation (without the ``models/`` prefix)【218229814388912†L340-L343】.
    return genai.GenerativeModel("gemini-2.5-flash")


def extract_product_info(model: Any, images: List[Image.Image]) -> Optional[Dict[str, Any]]:
    """Use the Gemini model to extract product details from a set of images.

    The function sends a multimodal prompt to the Gemini API that includes
    instructions and the uploaded product images.  The AI is asked to
    produce a structured JSON object containing the product name, category
    and expiry date.  If the API call fails or the response cannot be
    parsed as JSON, the function returns ``None``.

    Parameters
    ----------
    model : genai.GenerativeModel
        The Gemini model to use for content generation.
    images : list of PIL.Image.Image
        A list of images representing different sides of the product.

    Returns
    -------
    dict or None
        A dictionary with keys 'product_name', 'product_category' and
        'expiry_date', or ``None`` if extraction fails.
    """
    # Craft the system/user prompt.  Clear instructions improve the
    # determinism of the model and help ensure the response is structured.
    prompt_text = (
        "You are an assistant that extracts key information from images of "
        "retail products.  Given pictures of a product's packaging, "
        "identify the product's name (brand and product), determine a high‑level "
        "category (for example: snacks, medicine, juice, beverage, cleaning, "
        "cosmetics, grains, cereals, canned food, etc.) and read the expiry "
        "date if it is printed on the packaging.  When you reply, output only "
        "a JSON object with exactly three properties: \"product_name\", "
        "\"product_category\" and \"expiry_date\".  If a field cannot be determined, "
        "set its value to null instead of guessing.  Do not wrap the JSON in "
        "markdown backticks or include any explanatory text."
    )

    # Compose the input for generate_content.  The API accepts a list
    # where the first element can be a string (the prompt) and subsequent
    # elements are images.  Each PIL.Image object is accepted directly by
    # google-generativeai.
    content_list: List[Any] = [prompt_text] + images

    try:
        response = model.generate_content(content_list)
    except Exception as err:
        st.error(f"AI request failed: {err}")
        return None

    # The returned response has a 'text' attribute containing the model's
    # output.  We expect it to be a JSON string, but it might include
    # formatting markers such as code fences.  Clean and parse accordingly.
    raw_text = response.text.strip()
    # Remove optional code block markers
    if raw_text.startswith("```"):
        # Remove the initial fence (``` or ```json) and the trailing fence.
        parts = raw_text.split("```")
        # The JSON should be in the second element after splitting.
        if len(parts) >= 3:
            raw_text = parts[1].strip()
    try:
        data = json.loads(raw_text)
    except json.JSONDecodeError:
        st.error("Failed to parse JSON from AI response. Received:\n" + raw_text)
        return None
    return data


def parse_date(date_str: Optional[str]) -> Optional[datetime.date]:
    """Parse a date string into a ``datetime.date`` object.

    The date may come in a variety of formats (e.g. '2025-08-31',
    '31/08/25', 'Aug 2025', etc.).  The `dateutil` parser is flexible
    enough to handle many of these cases.  If parsing fails the
    function returns ``None``.

    Parameters
    ----------
    date_str : str or None
        The date string to parse.  If ``None`` or empty the function
        returns ``None``.

    Returns
    -------
    datetime.date or None
        The parsed date if successful, otherwise ``None``.
    """
    if not date_str:
        return None
    try:
        dt = date_parser.parse(date_str, dayfirst=True, fuzzy=True)
        return dt.date()
    except (ValueError, OverflowError, TypeError):
        return None


def compute_days_until(date_value: Optional[datetime.date]) -> Optional[int]:
    """Return the number of days from today until a given date.

    Parameters
    ----------
    date_value : datetime.date or None
        The future date for which to compute the difference.  If the
        value is ``None`` the function returns ``None``.

    Returns
    -------
    int or None
        The integer number of days remaining (negative if already past), or
        ``None`` if no date was provided.
    """
    if date_value is None:
        return None
    today = datetime.date.today()
    delta = date_value - today
    return delta.days


def main() -> None:
    """Run the Streamlit web application with enhanced styling."""
    st.set_page_config(page_title="FreshTrack – AI Grocery Inventory", page_icon="🛒", layout="wide")

    # Inject custom CSS so our app matches the provided HTML template.
    inject_custom_css()

    # Hero section replicating the design in the provided index.html.  Use
    # HTML markup here because Streamlit's standard widgets do not
    # support two‑column layouts with background gradients.
    hero_html = """
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <h1>Smart Grocery Management with AI</h1>
          <p>Never waste food again with our AI‑powered inventory system that automatically tracks expiry dates and alerts you before items go bad.</p>
          <div style="margin-top:1.5rem;">
            <a class="btn btn-primary" href="#add_form">Get Started</a>
            <a class="btn btn-outline" href="#inventory_table">View Inventory</a>
          </div>
        </div>
        <div class="hero-image">
          <img src="https://images.unsplash.com/photo-1589927986089-35812388d1f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Grocery Management App">
        </div>
      </div>
    </section>
    """
    st.markdown(hero_html, unsafe_allow_html=True)

    # Features section summarizing the AI capabilities.
    features_html = """
    <section class="features">
      <div class="section-title">
        <h2>AI‑Powered Features</h2>
        <p>Our advanced computer vision and machine learning algorithms make grocery management effortless.</p>
      </div>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon ai"><i class="fas fa-robot"></i></div>
          <div class="feature-title">Automatic Expiry Detection</div>
          <div class="feature-desc">Simply scan your grocery items and our AI will automatically detect and record expiry dates.</div>
        </div>
        <div class="feature-card">
          <div class="feature-icon vision"><i class="fas fa-camera"></i></div>
          <div class="feature-title">Product Recognition</div>
          <div class="feature-desc">Computer vision identifies products and categorizes them (snacks, medicine, juice, etc.).</div>
        </div>
        <div class="feature-card">
          <div class="feature-icon alert"><i class="fas fa-bell"></i></div>
          <div class="feature-title">Smart Alerts</div>
          <div class="feature-desc">Get timely notifications before items expire or when you're running low on regularly used products.</div>
        </div>
      </div>
    </section>
    """
    st.markdown(features_html, unsafe_allow_html=True)

    # Initialize the inventory in session state.  Each item is stored as a
    # dictionary so it can be easily converted to a DataFrame.
    if "inventory" not in st.session_state:
        st.session_state.inventory: List[Dict[str, Any]] = []

    api_key = get_api_key()
    model = load_model(api_key)

    # Anchor for the add form so the "Get Started" link scrolls here
    st.markdown('<div id="add_form"></div>', unsafe_allow_html=True)

    with st.form("product_form", clear_on_submit=True):
        uploaded_images = st.file_uploader(
            "Select up to four images (all sides of the product)",
            type=["png", "jpg", "jpeg"],
            accept_multiple_files=True,
            help="The more sides you provide, the better the AI can extract details."
        )
        is_medicine = st.checkbox(
            "This is a regularly consumed medicine",
            value=False,
            help="Check this if you take this medicine daily so the app can track your supply."
        )
        # Additional inputs only shown if the item is a medicine
        medicine_qty = None
        daily_use = None
        if is_medicine:
            medicine_qty = st.number_input(
                "Total units in this package (e.g., number of tablets)",
                min_value=1,
                step=1,
                value=1,
                help="Enter how many units are in the package you are adding."
            )
            daily_use = st.number_input(
                "Daily consumption (units per day)",
                min_value=1,
                step=1,
                value=1,
                help="Enter how many units you consume per day."
            )
        submit = st.form_submit_button("Add to Inventory")

        if submit:
            if not uploaded_images:
                st.error("Please upload at least one image of the product.")
            else:
                # Convert uploaded files to PIL images
                pil_images: List[Image.Image] = []
                for file in uploaded_images[:4]:  # limit to four images
                    try:
                        img = Image.open(file)
                        pil_images.append(img)
                    except Exception as ex:
                        st.warning(f"Could not read image {file.name}: {ex}")
                if pil_images:
                    st.info("Processing images with AI… this may take a few seconds.")
                    data = extract_product_info(model, pil_images)
                    if data is None:
                        st.error("Failed to extract product information. Please try again with clearer images.")
                    else:
                        # Parse the fields and compute derived values
                        product_name = data.get("product_name")
                        product_category = data.get("product_category")
                        expiry_date_raw = data.get("expiry_date")
                        expiry_date = parse_date(expiry_date_raw)
                        days_to_expiry = compute_days_until(expiry_date)

                        finish_date: Optional[datetime.date] = None
                        days_to_finish: Optional[int] = None
                        # If medicine, compute finish date based on quantity and daily use
                        if is_medicine and medicine_qty and daily_use:
                            # Compute number of full days supply left
                            supply_days = medicine_qty / daily_use
                            finish_date = datetime.date.today() + datetime.timedelta(days=supply_days)
                            days_to_finish = compute_days_until(finish_date)

                        # Append to session inventory
                        st.session_state.inventory.append(
                            {
                                "Product Name": product_name,
                                "Category": product_category,
                                "Expiry Date": expiry_date,
                                "Days to Expiry": days_to_expiry,
                                "Is Medicine": is_medicine,
                                "Units in Package": medicine_qty if is_medicine else None,
                                "Units per Day": daily_use if is_medicine else None,
                                "Finish Date": finish_date,
                                "Days to Finish": days_to_finish,
                                "Date Added": datetime.date.today(),
                            }
                        )
                        st.success(f"Added '{product_name or 'Unknown Product'}' to your inventory.")

    # Anchor for the inventory table so the "View Inventory" link scrolls here
    st.markdown('<div id="inventory_table"></div>', unsafe_allow_html=True)

    # Display the current inventory table if there are items
    if st.session_state.inventory:
        st.subheader("Current Inventory")
        df = pd.DataFrame(st.session_state.inventory)

        # Format date columns for nicer display
        date_cols = ["Expiry Date", "Finish Date", "Date Added"]
        for col in date_cols:
            df[col] = df[col].apply(lambda d: d.strftime("%Y-%m-%d") if isinstance(d, datetime.date) else "")

        # Display the table in the app
        st.dataframe(df, height=300)

        # Identify items nearing expiry (within 7 days)
        expiring_soon = df[
            (df["Days to Expiry"].astype("float").notna()) & (df["Days to Expiry"].astype("float") <= 7)
        ]

        # Identify medicines that will run out soon (within 3 days)
        running_low = df[
            (df["Is Medicine"] == True) &
            (df["Days to Finish"].astype("float").notna()) &
            (df["Days to Finish"].astype("float") <= 3)
        ]

        # Render custom alerts using the CSS classes defined above.  This
        # produces cards similar to the HTML template instead of plain
        # warning messages.  Each alert has a colored icon and text.
        if not expiring_soon.empty or not running_low.empty:
            st.markdown('<div class="alert-container">', unsafe_allow_html=True)
            # Expiry alerts
            for _, row in expiring_soon.iterrows():
                product = row["Product Name"] or "Unknown"
                days = int(row["Days to Expiry"]) if pd.notna(row["Days to Expiry"]) else None
                message = f"Expires in {days} days" if days is not None and days >= 0 else "Already expired"
                alert_html = f"""
                <div class="alert-card">
                  <div class="alert-icon alert-warning"><i class="fas fa-exclamation"></i></div>
                  <div class="alert-content">
                    <div class="alert-title">{product} expiring soon</div>
                    <div class="alert-text">Your {product} {message}. Consider consuming it soon.</div>
                  </div>
                </div>
                """
                st.markdown(alert_html, unsafe_allow_html=True)
            # Low supply alerts
            for _, row in running_low.iterrows():
                product = row["Product Name"] or "Unknown"
                days = int(row["Days to Finish"]) if pd.notna(row["Days to Finish"]) else None
                message = f"will run out in {days} days" if days is not None and days >= 0 else "is depleted"
                alert_html = f"""
                <div class="alert-card">
                  <div class="alert-icon alert-danger"><i class="fas fa-pills"></i></div>
                  <div class="alert-content">
                    <div class="alert-title">{product} running low</div>
                    <div class="alert-text">You have only a few units left. {product} {message}. Consider buying more.</div>
                  </div>
                </div>
                """
                st.markdown(alert_html, unsafe_allow_html=True)
            st.markdown('</div>', unsafe_allow_html=True)

        # Provide an option to clear the inventory
        if st.button("Clear Inventory"):
            st.session_state.inventory.clear()
            st.success("Inventory cleared.")

    else:
        st.info("Your inventory is empty. Add items using the form above.")


if __name__ == "__main__":
    main()

"""
Package installation instructions
===============================

To run this application you need the following Python packages.  Install
them using pip before launching the app:

```
pip install streamlit google-generativeai pandas python-dateutil pillow
```

Once installed, you can start the app with:

```
streamlit run ai_inventory_app.py
```

Make sure you have a valid Gemini API key.  For security you should
set the environment variable GEMINI_API_KEY with your key.  If you
leave it unset the application will use the fallback key specified
inside the script.
"""