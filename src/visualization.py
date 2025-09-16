import matplotlib.pyplot as plt
import seaborn as sns
from wordcloud import WordCloud
import pandas as pd
from nltk.corpus import stopwords
import nltk

nltk.download('stopwords')

def plot_sentiment_distribution(df, sentiment_column='sentiment'):
    """
    Plot sentiment distribution
    """
    sentiment_counts = df[sentiment_column].value_counts()
    
    fig, ax = plt.subplots(figsize=(8, 6))
    colors = ["#2e8b57", "#696969", "#dc143c"]  # Green, Gray, Red
    ax.pie(sentiment_counts.values, labels=sentiment_counts.index, autopct='%1.1f%%', 
           colors=colors, startangle=90)
    ax.set_title("Sentiment Distribution")
    
    return fig

def plot_rating_distribution(df, rating_column='rating'):
    """
    Plot rating distribution
    """
    rating_counts = df[rating_column].value_counts().sort_index()
    
    fig, ax = plt.subplots(figsize=(10, 6))
    colors = ["#dc143c", "#ff6b6b", "#696969", "#5cb85c", "#2e8b57"]
    bars = ax.bar(rating_counts.index.astype(str), rating_counts.values, color=colors)
    ax.set_xlabel("Rating")
    ax.set_ylabel("Count")
    ax.set_title("Rating Distribution")

    for bar in bars:
        height = bar.get_height()
        ax.text(bar.get_x() + bar.get_width()/2., height,
                f'{int(height)}', ha='center', va='bottom')
    
    return fig

def generate_wordcloud(df, text_column='review_text'):
    """
    Generate word cloud from reviews
    """
    all_reviews = " ".join(review for review in df[text_column])
    
    stop_words = set(stopwords.words('english'))
    words = all_reviews.split()
    filtered_words = [word for word in words if word.lower() not in stop_words and len(word) > 3]
    filtered_text = " ".join(filtered_words)
    
    wordcloud = WordCloud(width=800, height=400, background_color="white", 
                          colormap="viridis", max_words=50).generate(filtered_text)
    
    fig, ax = plt.subplots(figsize=(12, 6))
    ax.imshow(wordcloud, interpolation="bilinear")
    ax.axis("off")
    ax.set_title("Most Frequent Words in Reviews")
    
    return fig

def plot_source_distribution(df, source_column='source'):
    """
    Plot distribution of reviews by source
    """
    source_counts = df[source_column].value_counts()
    
    fig, ax = plt.subplots(figsize=(8, 6))
    ax.pie(source_counts.values, labels=source_counts.index, autopct='%1.1f%%', 
           colors=["#FF5858", "#4DB3FF"], startangle=90)
    ax.set_title("Review Sources")
    
    return fig