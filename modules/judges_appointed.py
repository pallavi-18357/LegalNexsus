import requests
from bs4 import BeautifulSoup
import pandas as pd
import tabula

from modules.trainedModel import threshold, model, v

def get_judges(input):
    url = 'https://doj.gov.in/list-of-high-court-judges/'
    response = requests.get(url)
    soup = BeautifulSoup(response.content, 'html.parser')

    list = soup.find('div', class_='gen-list')
    if not list:
        return None

    list_items = list.find_all('li')

    pdf_links = []
    for item in list_items:
        a_tag = item.find('a')
        if a_tag:
            list_text = a_tag.find('div', class_='list-text')
            if list_text:
                list_text = list_text.get_text(strip=True)
                if input.upper() in list_text:
                    href_value = a_tag.get('href')
                    if href_value:
                        pdf_links.append(href_value)

    if pdf_links:
        return pdf_links[0]
    return None
    
def get_vacancy():
    url = 'https://doj.gov.in/vacancy-position/'
    response = requests.get(url)
    soup = BeautifulSoup(response.content, 'html.parser')

    pdf_link = soup.find('div', rel='col-xs-12')

    vacancy_link = pdf_link.find('a', href=True, string=lambda text: text and 'VACANCY POSITIONS AS ON 01.09.2024 (PDF 66KB)' in text)

    if vacancy_link:
        pdf_url = vacancy_link['href']
        print("PDF Link:", pdf_url)
    else:
        print("PDF link not found.")


#user_input = "delhi"
#user_input = input("Enter court name: ")
def judge(query):
    pdf_link = get_judges(query)
    
    if not pdf_link:
        return f"Sorry, I couldn't find information about judges for '{query}'. Please try with a different court name."

    try:
        dfs = tabula.read_pdf(pdf_link, pages='1')
        if not dfs or len(dfs) == 0:
            return "Sorry, I couldn't extract data from the PDF. Please try again later."
        
        df = dfs[0]
        df_cleaned = df.dropna(how='all')
        specific_columns = [0, 1, 3, 4, 5] 
        if max(specific_columns) < len(df_cleaned.columns):
            return (df_cleaned.iloc[:, specific_columns])
        else:
            return ("Some column indices are out of range.")
    except Exception as e:
        return f"Sorry, I encountered an error while processing the judges data: {str(e)}"
