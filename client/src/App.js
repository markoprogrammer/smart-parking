import React, { Component } from 'react';
import GoogleMapReact from 'google-map-react';
import axios from 'axios';
import Button from '@material-ui/core/Button';
import { createMuiTheme } from '@material-ui/core';
import { ThemeProvider } from '@material-ui/core';
import {
  CssBaseline,
  AppBar,
  Typography
} from "@material-ui/core";
import Toolbar from '@material-ui/core/Toolbar';
import IconButton from '@material-ui/core/IconButton';
import MenuIcon from '@material-ui/icons/Menu';
import './App.css'


var blueCoords = [
  { lat: 25.774, lng: -60.190 },
  { lat: 18.466, lng: -46.118 },
  { lat: 32.321, lng: -44.757 }
];

const AnyReactComponent = ({ text }) => <div className={'spot'}></div>;

class SimpleMap extends Component {

  constructor(props) {
    super(props);
    this.getUser = this.getUser.bind(this);
    this.state = {
      currentLatitude: null,
      currentLongitude: null
    }
  }

  static defaultProps = {
    center: {
      lat: 59.95,
      lng: 30.33
    },
    zoom: 11
  };

  async getUser() {
    try {
      let response;
      if (process.env.REACT_APP_API) {
        response = await axios.get(process.env.REACT_APP_API + '/api');
      } else {
        response = await axios.get('/api');
      }
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  }

  componentDidMount() {
    this.getUser();
    this.tryGeolocation();
  }

  onLocationSet = (position) => {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;
    this.setState({ currentLatitude: latitude, currentLongitude: longitude })
  }

  errorOnLocationSet = () => {
    console.error('Unable to retrieve your location');
  }

  tryGeolocation = () => {
    if (!navigator.geolocation) {
      console.error('Geolocation is not supported by your browser');
    } else {
      console.log('Geolocation started');
      navigator.geolocation.getCurrentPosition(this.onLocationSet, this.errorOnLocationSet);
    }
  }

    handleGoogleMapApi =(google) => {
    console.log(google);

    var redCoords = [
      { lat: 25.774, lng: -80.190 },
      { lat: 18.466, lng: -66.118 },
      { lat: 32.321, lng: -64.757 }
    ];

    var greenCoords = [
      { lat: 21, lng: -80 },
      { lat: 11, lng: -66 },
      { lat: 30, lng: -60 }
    ];

    // Construct a draggable red triangle with geodesic set to true.
    new google.maps.Polygon({
      map: google.map,
      paths: redCoords,
      strokeColor: '#FF0000',
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: '#FF0000',
      fillOpacity: 0.35,
      draggable: false,
      editable: true,
      geodesic: true
    });

    // Construct a draggable blue triangle with geodesic set to false.
    let bluePolygon = new google.maps.Polygon({
      map: google.map,
      paths: blueCoords,
      strokeColor: '#0000FF',
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: '#0000FF',
      fillOpacity: 0.35,
      draggable: true,
      editable: true,
      geodesic: false
    });

    new google.maps.Polygon({
      map: google.map,
      paths: greenCoords,
      strokeColor: '#00FF00',
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: '#00FF00',
      fillOpacity: 0.35,
      draggable: true,
      editable: true,
      geodesic: false
    });

    google.map.addListener('click', function(e) {
      console.log(e.latLng);
      blueCoords.push({ lat: e.latLng.lat(), lng: e.latLng.lng() });
      bluePolygon.setMap(null);
      bluePolygon = new google.maps.Polygon({
        map: google.map,
        paths: blueCoords,
        strokeColor: '#0000FF',
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: '#0000FF',
        fillOpacity: 0.35,
        draggable: true,
        editable: true,
        geodesic: false
      });
    });
  }

  render() {

    const theme = createMuiTheme({
      palette: {
        type: 'dark'
      },
    });


    return (
      // Important! Always set the container height explicitly
      <ThemeProvider theme={theme}>

        <CssBaseline />
        <div style={{ height: '100vh', width: '100%', display: 'flex', flexDirection: 'column' }}>
          <div>
            <AppBar color="inherit">
              <Toolbar>
                <IconButton edge="start" color="inherit" aria-label="menu">
                  <MenuIcon />
                </IconButton>
                <Typography variant="h6" style={{ flexGrow: 1 }}>
                  Smart Parking
                </Typography>
                <Button color="inherit">Login</Button>
              </Toolbar>
            </AppBar>
          </div>
          <div style={{ flex: 1 }}>
            {this.state.currentLatitude && this.state.currentLongitude &&
              <GoogleMapReact
                bootstrapURLKeys={{ key: 'AIzaSyCQDmbFI-GQiniBNFEG40GE007ZUuOY6Uc' }}
                defaultCenter={{ lat: this.state.currentLatitude || 44, lng: this.state.currentLongitude || 44 }}
                defaultZoom={17}
                yesIWantToUseGoogleMapApiInternals
                onGoogleApiLoaded={this.handleGoogleMapApi}
                options={map => ({ mapTypeId: map.MapTypeId.SATELLITE })}
              >
                <AnyReactComponent
                  lat={this.state.currentLatitude}
                  lng={this.state.currentLongitude}
                  text="My Marker"
                  // style={{zIndex: 1000, backgroundColor: "red"}}
                  key={1}
                />
              </GoogleMapReact>
            }
          </div>
          <div style={{ display: "flex" }}>
            <Button style={{ flex: 1 }} variant="outlined" size="medium">
              <span style={{ color: "#ff08ff" }}>A 30min</span>
            </Button>
            <Button style={{ flex: 1 }} variant="outlined" size="medium">
              <span style={{ color: "#e81111" }}>Red</span>
            </Button>
            <Button style={{ flex: 1 }} variant="outlined" size="medium">
              <span style={{ color: "#fff026" }}>Yellow</span>
            </Button>
            <Button style={{ flex: 1 }} variant="outlined" size="medium">
              <span style={{ color: "#3fe60a" }}>Green</span>
            </Button>
          </div>
        </div>
      </ThemeProvider>
    );
  }
}

export default SimpleMap;