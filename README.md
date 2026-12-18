# Lie Detector AI: Multimodal Deception Detection Interface

> The interface I designed for our Bachelor thesis on AI lie detection, rebuilt as a working web app with my own explainable text-deception model running in the browser.

![UI/UX](https://img.shields.io/badge/role-UI%2FUX_design_%26_QA-1A73E8) ![NLP](https://img.shields.io/badge/NLP-TF--IDF_%2B_Logistic_Regression-D32F2F) ![Explainable AI](https://img.shields.io/badge/explainable-word--level_evidence-4CAF50) ![JavaScript](https://img.shields.io/badge/runs_in-the_browser-FFEB3B)

**🔗 Live demo:** [sabah5552.github.io/Lie_Detector_AI](https://sabah5552.github.io/Lie_Detector_AI/) · **📄 Thesis:** [Bachelor_Thesis_Lie_Detector_AI.pdf](docs/Bachelor_Thesis_Lie_Detector_AI.pdf)

<p align="center">
  <img src="images/demo_text_analysis.png" alt="Text analysis page of the live demo" width="820">
</p>

## The Project

**Lie Detector AI** was our capstone for the BSc (Hons) Computer Science at Taylor's University (2025), supervised by Dr Humaira Ashraf. Traditional lie detection looks at one signal at a time. Our team built a **multimodal** system that combines **video** (facial expressions), **voice** and **text**, with deep learning models (ResNet, BERT, cross-modal attention) behind a FastAPI backend.

| Team member | Role |
|---|---|
| Wang Kai | Group leader, project management |
| Hao Xinkai | Algorithm engineer: research and model design |
| Li Yule | Frontend developer |
| Aaditya Vivek Prasade | Backend developer: FastAPI, speech and NLP modules |
| **Sabah Azrin Karim (me)** | **UI/UX design** (brand, colour system, all screens) and **QA and usability testing** |

The team's multimodal model code is published by Klika at [github.com/Klika-Wong/LIE_Detection](https://github.com/Klika-Wong/LIE_Detection). The thesis models were trained on the University of Michigan courtroom recordings and tested on videos our team recorded ourselves. Neither can be shared: the first for licensing reasons, the second to protect the privacy of the people filmed.

## My Work

### 1. Interface design (thesis)

I designed the visual identity and every screen. The **truth–lie meter** became both the logo and the main way results are shown: green for truth, yellow for uncertain, red for lie, so a non-expert can read a result at a glance.

<p align="center">
  <img src="images/thesis_logo.png" alt="Lie Detector AI logo" width="230">
</p>
<p align="center">
  <img src="images/colour_palette.png" alt="Colour palette" width="760">
</p>

- **Black background** for contrast and less eye strain during long sessions; **white** text for readability.
- **Blue** for actions (buttons, active menu items) to signal trust and technology.
- **Green / yellow / red** reserved only for results, so colour always means the same thing.

<p align="center">
  <img src="images/thesis_screens.png" alt="Thesis screen designs: welcome, login, dashboard, text, voice, registration" width="900">
</p>

### 2. Testing (thesis)

With Hao Xinkai, I designed the front-end test cases (file upload, analysis progress, report download, confidence score display and chart generation), which all team members executed. Testing also covered usability and how the system handled unsupported files, and led to layout changes for smaller screens.

### 3. A working rebuild (this repository)

**This is not the original thesis system.** Its models and data cannot be shared (see above), so the original interface cannot run. So I rebuilt it as a web app and trained **my own text-deception model** on a public dataset to power it:

- **Text analysis (live):** paste a statement and the needle moves; the verdict is *likely truthful*, *uncertain* or *likely deceptive*.
- **Explainable by design:** every word is highlighted by how much it pushed the decision towards truth or lie, with the strongest signals listed.
- **Private:** the model runs entirely in the browser (about 1.1 MB); nothing typed is sent anywhere.
- **Voice and video** are shown as clearly labelled design previews.

## The Text Model

**Data:** *Deceptive Opinion Spam Corpus v1.4* (Ott et al., 2011; 2013): 1,600 hotel reviews of 20 Chicago hotels, half written by real guests and half written by people paid to fake a review.

**Method:** TF-IDF on words and word pairs, then four classifiers, tested with **5-fold cross-validation grouped by hotel**, so every review is judged by a model that never saw that hotel. This prevents the model from scoring well just by memorising hotel names.

| Model | Accuracy | Precision (lie) | Recall (lie) | F1 (lie) |
|---|---|---|---|---|
| Baseline (always one class) | 50.0% | – | 0.000 | 0.000 |
| Naive Bayes | 87.4% | 0.838 | 0.928 | 0.881 |
| Linear SVM | 88.8% | 0.901 | 0.871 | 0.886 |
| **Logistic Regression (final)** | **88.8%** | **0.901** | **0.872** | **0.886** |

**Logistic Regression was chosen** for the app: it tied with the Linear SVM for the best accuracy (**88.8%**, correct on 1,421 of 1,600 reviews from unseen hotels), but it also gives a probability, which drives the meter. It is also fully explainable, because each word has a single weight that can be shown to the user. Guessing gives 50%, and human judges in the original study did only slightly better.

<p align="center">
  <img src="images/model_comparison.png" alt="Model comparison" width="520">
  <img src="images/confusion_matrix.png" alt="Confusion matrix" width="340">
</p>

### What gives a fake review away?

<p align="center">
  <img src="images/top_words.png" alt="Words that suggest deceptive or truthful reviews" width="820">
</p>

- **Fake reviews tell a story about the writer:** *my*, *my stay*, *vacation*, *experience*, and lots of scene-setting with *Chicago* and *luxury*.
- **Real reviews describe the place:** *location*, *floor*, *small*, *bathroom*, *street*, *breakfast*, and they often say *we* because real guests rarely travel alone.
- This matches the original research: people who have not stayed somewhere cannot give concrete spatial details, so they fill the gap with feelings and superlatives.
- One caution: a few hotel names (e.g. *hilton*) also appear, a sign that some deceptive reviews name the hotel more often. Testing on unseen hotels keeps this from inflating the score.

## About the Thesis Results

The thesis reports an **average accuracy of about 78%** for the full multimodal system. This should be read with care: the courtroom dataset was small, an early text-only BERT trial scored only 28.57%, and the model code's author notes the models are prone to overfitting. The rebuild in this repository is a separate, smaller model and its scores are not comparable to the thesis system.

## Limitations and Ethics

- The text model learned what **fake written hotel reviews** look like. It is not a general lie detector, and it will be less reliable on other kinds of text.
- It detects writing patterns, not lies in speech, faces or interviews.
- Deception detection can harm people if trusted blindly. The interface shows probabilities and evidence rather than a hard verdict, and states that it must never be used to make decisions about a real person.

## Repository Contents

| File | Description |
|---|---|
| `index.html` | The web app: welcome page, dashboard, text analysis, voice and video previews, about page |
| `model.js` | Runs the exported model in the browser (same maths as scikit-learn, checked to within 0.000001) |
| `model.json` | The trained model: vocabulary, IDF values and word weights |
| `Lie_Detector_Text_Model.ipynb` | Training notebook: data, model comparison, explanations, export |
| `images/` | Thesis designs and result charts |
| `docs/Bachelor_Thesis_Lie_Detector_AI.pdf` | The full thesis report (design in Chapter 4, testing in Chapter 6) |

## How to Run

**Demo:** open the [live demo](https://sabah5552.github.io/Lie_Detector_AI/).

**Locally:** the app is plain HTML and JavaScript, but it needs a local web server to load the model:
```bash
git clone https://github.com/Sabah5552/Lie_Detector_AI.git
cd Lie_Detector_AI
python3 -m http.server 8000
# then open http://localhost:8000
```

**Retrain the model:** open `Lie_Detector_Text_Model.ipynb` in Google Colab and choose *Runtime → Run all*. The dataset downloads automatically.

## Credits and Licence

- Dataset: M. Ott, Y. Choi, C. Cardie and J. T. Hancock (2011), *Finding Deceptive Opinion Spam by Any Stretch of the Imagination*, ACL; M. Ott, C. Cardie and J. T. Hancock (2013), *Negative Deceptive Opinion Spam*, NAACL. Licensed CC BY-NC-SA 3.0, so the model in this repository is shared for non-commercial use under the same licence.
- Thesis team: Wang Kai, Hao Xinkai, Li Yule, Aaditya Vivek Prasade and Sabah Azrin Karim. Supervisor: Dr Humaira Ashraf, Taylor's University.

## Author

**Sabah Azrin Karim**
[LinkedIn](https://www.linkedin.com/in/sabah-azrin-karim-387bb4215) · [GitHub](https://github.com/Sabah5552)
