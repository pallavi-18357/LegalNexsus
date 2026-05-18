from modules.court_code import live_links

def live_stream_high(court_type):
    url = ''
    output = None
    for key in live_links:
        if key.lower() in court_type.lower():
            url = live_links[key]
            output = ("By following this link you can watch live stream of "+key+" high court " +url)
            break
    
    if output is None:
        return "Sorry, I couldn't find live streaming information for that court. Currently, live streaming is available for: " + ", ".join(live_links.keys())
    
    return output    

def live_stream_supreme():
    url = "https://www.youtube.com/@supremecourtofindia5950/streams"
    return url


def live(court_type):
    if 'high' in court_type.lower():
        live_stream = live_stream_high(court_type)
    elif 'supreme' in court_type.lower():
        live_stream = live_stream_supreme()
    else:
        live_stream = "Sorry, I couldn't identify the court type. Please specify 'high court' or 'supreme court' in your query."
    
    return live_stream