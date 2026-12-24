---
title: "Montreal Temperature Forecasting"
excerpt: "Comparing recurrent networks and gradient-boosted trees for 24-hour temperature forecasts in Montreal."
status: "Course project, 2025"
date: 2025-08-01
order: 4
art: weather
card_title: "Montreal temperature forecasting"
card: "Recurrent networks against gradient-boosted trees over a 24-hour horizon."
---

**Keywords:** Time-Series Analysis, XGBoost, Recurrent Networks

## Project Details
Forecasts Montreal's temperature for each of the next 24 hours from historical hourly weather records.

* **Models compared:** LSTM and GRU networks on seven-day sequences, one XGBoost model per forecast hour, and Prophet as a classical baseline.
* **Tuning:** Random search with cross-validation for both the recurrent networks and XGBoost.
* **Result:** I expected a hybrid to win, with XGBoost for the first hours and the GRU for later ones. Instead, XGBoost had the lower error at every hour, so it became the final model on its own.

[View Code on GitHub](https://github.com/lihaoyuwilson/Montreal-Specific-Hourly-Weather-Prediction){: .btn}
