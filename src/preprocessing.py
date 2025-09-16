import pandas as pd
import re
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from nltk.stem import WordNetLemmatizer
import nltk

# Download required NLTK data
nltk.download('punkt')
nltk.download('stopwords')
nltk.download('wordnet')

def preprocess_reviews(df, text_column='review_text'):
    """
    Preprocess review text by cleaning, tokenizing, and lemmatizing
    """
    # Initialize lemmatizer and stopwords
    lemmatizer = WordNetLemmatizer()
    stop_words = set(stopwords.words('english'))
    
    def clean_text(text):
        # Convert to lowercase
        text = text.lower()
        
        # Remove special characters and digits
        text = re.sub(r'[^a-zA-Z\s]', '', text)
        
        # Tokenize
        tokens = word_tokenize(text)
        
        # Remove stopwords and lemmatize
        tokens = [lemmatizer.lemmatize(token) for token in tokens if token not in stop_words]
        
        return ' '.join(tokens)
    
    # Apply cleaning
    df['cleaned_text'] = df[text_column].apply(clean_text)
    
    return df

if __name__ == "__main__":
    # For testing
    sample_df = pd.DataFrame({
        'review_text': [
            "Excellent service and great location! Would definitely stay again.",
            "Poor experience. The rooms were dirty and the staff was rude."
        ]
    })
    
    processed_df = preprocess_reviews(sample_df)
    print(processed_df[['review_text', 'cleaned_text']])