# How the Chatbot Model is Trained

## Overview
The chatbot uses a **Text Classification** approach with **Multinomial Naive Bayes** algorithm to categorize user queries into different types (Laws, Legal Services, Complaints, etc.).

---

## Step-by-Step Training Process

### 1. **Data Collection & Preparation**

#### Training Dataset (`doj_queries.csv`)
- **Format**: CSV file with 2 columns:
  - `Category`: The type/category of the query (e.g., "Laws", "Legal Services", "Complaints")
  - `Query`: Example user questions/phrases for that category

- **Current Dataset**: ~1,130 training examples across 10 categories:
  - Divisions (Type 0)
  - Judges Appointed (Type 1)
  - Judges Vacancy (Type 2)
  - Case pendency (Type 3)
  - Live Stream (Type 4)
  - Laws (Type 6)
  - Legal Services (Type 7)
  - Complaints (Type 8)
  - Case Status (Type 9)
  - Rights (Type 10)
  - Government Schemes (Type 11)

#### Example Training Data:
```csv
Category,Query
Laws,What are the laws in India?
Legal Services,Where can I get legal help?
Complaints,How to file a complaint?
Case Status,What is my case status?
Rights,What are my legal rights?
Government Schemes,What government schemes are available?
```

---

### 2. **Data Preprocessing**

```python
# Load the CSV file
df = pd.read_csv("modules/doj_queries.csv")

# Convert category names to numbers
def get_number(x):
    if x == 'Divisions': return 0
    elif x == 'Judges Appointed': return 1
    elif x == 'Laws': return 6
    # ... etc
    else: return 5  # Default/Unknown

df['type'] = df['Category'].apply(get_number)
```

**What happens here:**
- Each category name is converted to a numeric code (0, 1, 2, etc.)
- This makes it easier for the machine learning algorithm to work with

---

### 3. **Train-Test Split**

```python
X_train, X_test, y_train, y_test = train_test_split(
    df.Query,      # Input: User queries
    df.type,       # Output: Category numbers
    test_size=0.4  # 40% for testing, 60% for training
)
```

**What happens here:**
- **60% of data** → Used for training (model learns from this)
- **40% of data** → Used for testing (to check if model learned correctly)
- This prevents overfitting and helps evaluate model performance

---

### 4. **Text Vectorization (Feature Extraction)**

```python
v = CountVectorizer()
X_train_cv = v.fit_transform(X_train.values)
```

**What happens here:**
- **CountVectorizer** converts text into numbers (vectors)
- It creates a "vocabulary" of all unique words in the training data
- Each query is converted into a vector showing how many times each word appears

**Example:**
```
Query: "How to file a complaint?"
Becomes: [0, 1, 0, 1, 1, 0, 1, 0, ...] 
         (vector showing word counts)
```

**Why this is needed:**
- Machine learning algorithms can't understand text directly
- They need numbers to work with
- This process converts human language into mathematical representations

---

### 5. **Model Training**

```python
model = MultinomialNB()  # Create the model
model.fit(X_train_cv, y_train)  # Train it
```

**What happens here:**
- **Multinomial Naive Bayes** is a probabilistic classification algorithm
- It learns patterns from the training data
- For each category, it learns:
  - Which words are common
  - How often certain words appear together
  - Probability of a query belonging to each category

**How Naive Bayes Works:**
1. It calculates the probability of each word appearing in each category
2. When a new query comes in, it calculates:
   - P(Category | Query) = Probability that query belongs to a category
3. It picks the category with the highest probability

**Example Learning:**
- Model learns: "complaint", "file", "lodge" → Category 8 (Complaints)
- Model learns: "rights", "legal", "constitutional" → Category 10 (Rights)
- Model learns: "case", "status", "check" → Category 9 (Case Status)

---

### 6. **Model Evaluation (Testing)**

```python
X_test_cv = v.transform(X_test)
y_pred = model.predict(X_test_cv)
```

**What happens here:**
- The model makes predictions on the test data
- We can compare `y_pred` (predictions) with `y_test` (actual categories)
- This tells us how accurate the model is

---

### 7. **Prediction with Confidence Threshold**

```python
def threshold(query, model, vectorizer, threshold=0.5):
    queries_count = vectorizer.transform([query])
    probabilities = model.predict_proba(queries_count)
    max_prob = np.max(probabilities)
    
    if max_prob < threshold:
        return 5  # Default/Unknown category
    else:
        return model.predict(queries_count)[0]
```

**What happens here:**
- When a user asks a question:
  1. Query is converted to vector format
  2. Model calculates probabilities for each category
  3. If highest probability < 0.5 (50%), it's marked as "Unknown"
  4. Otherwise, returns the category with highest probability

**Why threshold is important:**
- Prevents the model from making confident predictions on unclear queries
- If confidence is low, it returns a default "I don't understand" response

---

## Complete Training Flow Diagram

```
1. Load CSV Data (1,130 examples)
   ↓
2. Convert Categories to Numbers
   ↓
3. Split: 60% Train / 40% Test
   ↓
4. Convert Text → Numbers (Vectorization)
   ↓
5. Train MultinomialNB Model
   ↓
6. Model Learns Patterns
   ↓
7. Ready for Predictions!
```

---

## How It Works in Real-Time

### When User Asks: "What are my legal rights?"

1. **Input**: `"What are my legal rights?"`

2. **Vectorization**: 
   ```
   [0, 1, 0, 1, 1, 0, 1, 0, ...]
   ```

3. **Model Prediction**:
   ```
   Probabilities:
   - Category 0 (Divisions): 0.02
   - Category 6 (Laws): 0.15
   - Category 10 (Rights): 0.78  ← Highest!
   - Category 11 (Schemes): 0.05
   ```

4. **Result**: Category 10 (Rights) - Confidence: 78%

5. **Response**: Routes to `legal_info.get_rights_info()` function

---

## Key Components

### 1. **CountVectorizer**
- Converts text into numerical features
- Creates a "bag of words" representation
- Counts word frequencies

### 2. **Multinomial Naive Bayes**
- Simple but effective for text classification
- Fast training and prediction
- Works well with small to medium datasets
- Assumes words are independent (naive assumption, but works well in practice)

### 3. **Threshold Function**
- Adds confidence checking
- Prevents false predictions
- Returns default category if confidence is too low

---

## Advantages of This Approach

✅ **Simple & Fast**: Quick training and prediction  
✅ **Works with Small Data**: Doesn't need millions of examples  
✅ **Interpretable**: Easy to understand what the model learned  
✅ **No External APIs**: Runs completely locally  
✅ **Lightweight**: Low memory and computational requirements  

---

## Limitations & Future Improvements

### Current Limitations:
- Limited vocabulary (only words in training data)
- Doesn't understand context/semantics deeply
- Can't handle typos or variations well
- Fixed categories (can't learn new ones automatically)

### Possible Improvements:
1. **Use TF-IDF** instead of CountVectorizer (better word weighting)
2. **Add more training data** (more examples = better accuracy)
3. **Use Word Embeddings** (Word2Vec, GloVe) for semantic understanding
4. **Deep Learning Models** (LSTM, BERT) for better context understanding
5. **Spell Checker** to handle typos
6. **Synonym Expansion** to handle word variations

---

## Training Data Quality Tips

For best results, training data should:
- ✅ Have balanced examples across all categories
- ✅ Include various phrasings of the same question
- ✅ Cover different ways people might ask
- ✅ Include common typos and variations
- ✅ Have at least 20-30 examples per category

---

## Summary

The model is trained using **supervised learning**:
1. **Input**: Labeled examples (queries + categories)
2. **Process**: Convert text to numbers, train Naive Bayes classifier
3. **Output**: A model that can predict query categories
4. **Usage**: Real-time classification of user queries with confidence checking

The entire training happens automatically when the module is imported, so the model is always up-to-date with the latest training data!

