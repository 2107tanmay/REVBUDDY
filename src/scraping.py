import requests
from bs4 import BeautifulSoup
import time
import re
import pandas as pd
from datetime import datetime, timedelta
import random
import json

def get_tripadvisor_hotel_id(hotel_name):
    """
    Search for a hotel on TripAdvisor and return its ID
    """
    # This is a simplified version - in production, you'd need to handle
    # the actual TripAdvisor search and parsing
    search_url = f"https://www.tripadvisor.com/Search?q={hotel_name.replace(' ', '+')}"
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    
    try:
        response = requests.get(search_url, headers=headers, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Look for hotel results
        hotel_results = soup.find_all('div', {'class': 'result-title'})
        
        if hotel_results:
            # Extract the first hotel result URL
            first_result = hotel_results[0].find('a')['href']
            hotel_id = re.search(r'-d(\d+)', first_result)
            if hotel_id:
                return hotel_id.group(1)
    except Exception as e:
        print(f"Error searching for hotel: {e}")
    
    return None

def scrape_tripadvisor(hotel_name, max_reviews=30):
    """
    Scrape TripAdvisor for hotel reviews
    """
    print(f"Scraping TripAdvisor for {hotel_name}...")
    
    # Get hotel ID first
    hotel_id = get_tripadvisor_hotel_id(hotel_name)
    
    if not hotel_id:
        print("Hotel not found on TripAdvisor")
        return []
    
    reviews = []
    base_url = f"https://www.tripadvisor.com/Hotel_Review-g{hotel_id}-d{hotel_id}-Reviews"
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    
    try:
        # Get the main reviews page
        response = requests.get(base_url, headers=headers, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Extract reviews
        review_elements = soup.find_all('div', {'class': 'YibKl'})
        
        for i, review in enumerate(review_elements[:max_reviews]):
            try:
                # Extract rating
                rating_class = review.find('span', {'class': 'ui_bubble_rating'})['class'][1]
                rating = int(rating_class.split('_')[-1]) / 10
                
                # Extract review text
                review_text = review.find('q', {'class': 'XllAv'}).text.strip()
                
                # Extract date
                date_element = review.find('span', {'class': 'teHYY'})
                review_date = parse_relative_date(date_element.text) if date_element else datetime.now()
                
                # Extract traveler type if available
                traveler_type = "Not specified"
                traveler_info = review.find('span', {'class': '1gEp2'})
                if traveler_info:
                    traveler_type = traveler_info.text
                
                reviews.append({
                    'hotel': hotel_name,
                    'review_date': review_date,
                    'review_text': review_text,
                    'rating': rating,
                    'source': 'TripAdvisor',
                    'traveler_type': traveler_type,
                    'stay_duration': 'Not specified'
                })
            except Exception as e:
                print(f"Error parsing review {i}: {e}")
                continue
                
    except Exception as e:
        print(f"Error scraping TripAdvisor: {e}")
    
    return reviews

def scrape_booking_com(hotel_name, max_reviews=30):
    """
    Scrape Booking.com for hotel reviews
    """
    print(f"Scraping Booking.com for {hotel_name}...")
    
    # This is a simplified version - in production, you'd need to handle
    # the actual Booking.com search and parsing
    
    search_url = f"https://www.booking.com/searchresults.html?ss={hotel_name.replace(' ', '+')}"
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
    }
    
    reviews = []
    
    try:
        response = requests.get(search_url, headers=headers, timeout=10)
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Find the first hotel result
        hotel_link = soup.find('a', {'class': 'e13098a59f'})
        
        if hotel_link:
            hotel_url = "https://www.booking.com" + hotel_link['href']
            
            # Get the hotel page
            response = requests.get(hotel_url, headers=headers, timeout=10)
            soup = BeautifulSoup(response.text, 'html.parser')
            
            # Extract reviews
            review_elements = soup.find_all('li', {'class': 'review_item'})
            
            for i, review in enumerate(review_elements[:max_reviews]):
                try:
                    # Extract rating
                    rating_element = review.find('div', {'class': 'bui-review-score__badge'})
                    rating = float(rating_element.text.strip()) if rating_element else 0
                    
                    # Extract review text
                    review_text_element = review.find('div', {'class': 'c-review__body'})
                    review_text = review_text_element.text.strip() if review_text_element else "No review text"
                    
                    # Extract date
                    date_element = review.find('span', {'class': 'c-review-block__date'})
                    review_date = parse_relative_date(date_element.text) if date_element else datetime.now()
                    
                    # Extract traveler type
                    traveler_type = "Not specified"
                    traveler_element = review.find('span', {'class': 'bui-avatar-block__title'})
                    if traveler_element:
                        traveler_type = traveler_element.text.strip()
                    
                    # Extract stay duration (not always available)
                    stay_duration = "Not specified"
                    
                    reviews.append({
                        'hotel': hotel_name,
                        'review_date': review_date,
                        'review_text': review_text,
                        'rating': rating,
                        'source': 'Booking.com',
                        'traveler_type': traveler_type,
                        'stay_duration': stay_duration
                    })
                except Exception as e:
                    print(f"Error parsing review {i}: {e}")
                    continue
                    
    except Exception as e:
        print(f"Error scraping Booking.com: {e}")
    
    return reviews

def parse_relative_date(date_str):
    """
    Convert relative date strings to actual dates
    """
    now = datetime.now()
    
    if 'day' in date_str:
        days_ago = int(re.search(r'(\d+)', date_str).group(1))
        return now - timedelta(days=days_ago)
    elif 'week' in date_str:
        weeks_ago = int(re.search(r'(\d+)', date_str).group(1))
        return now - timedelta(weeks=weeks_ago)
    elif 'month' in date_str:
        months_ago = int(re.search(r'(\d+)', date_str).group(1))
        return now - timedelta(days=months_ago * 30)
    else:
        return now

def merge_reviews(tripadvisor_reviews, booking_reviews):
    """
    Merge reviews from different sources into a single DataFrame
    """
    all_reviews = tripadvisor_reviews + booking_reviews
    return pd.DataFrame(all_reviews)