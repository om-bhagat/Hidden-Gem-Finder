# Hidden-Gem-Finder
# Hidden Gems Finder

Hidden Gems Finder is an interactive travel discovery website that helps users find interesting local places across the United States. Users can explore a U.S. map, select a state, filter by category, view place cards, save favorites, and open a Learn More link for each hidden gem.

## Features

- Interactive United States map
- Hover effect that highlights and enlarges each state
- Click a state to find hidden gems
- Category filtering
- Search by place, city, state, or keyword
- Hidden gem cards with images and descriptions
- Details popup modal
- Favorites saved with `localStorage`
- Learn More button that opens a web search for more information
- Geoapify Places API support for real place data
- Responsive layout for desktop and mobile

## Built With

- HTML
- CSS
- JavaScript
- D3.js
- TopoJSON
- Geoapify Places API

## How It Works

The website starts with sample hidden gem data. When a user clicks a state on the map, the app can call the Geoapify Places API to load real places near that state.

Basic flow:

```text
User clicks a state
↓
JavaScript gets the state name
↓
The app finds that state's center coordinates
↓
Geoapify Places API returns real places
↓
Results display as hidden gem cards
