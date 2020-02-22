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