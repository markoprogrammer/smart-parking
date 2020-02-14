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


class SimpleMap extends Component {

  constructor(props) {
    super(props);
    this.getUser = this.getUser.bind(this);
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
            <AppBar color="inherit" position="static">
              <Toolbar>
                <IconButton edge="start" color="inherit" aria-label="menu">
                  <MenuIcon />
                </IconButton>
                <Typography variant="h6" style={{ flexGrow: 1}}>
                  Smart Parking
                </Typography>
                <Button color="inherit">Login</Button>
              </Toolbar>
            </AppBar>
          </div>
          <div style={{ flex: 1 }}>
            <GoogleMapReact
              bootstrapURLKeys={{ key: 'AIzaSyCQDmbFI-GQiniBNFEG40GE007ZUuOY6Uc' }}
              defaultCenter={this.props.center}
              defaultZoom={this.props.zoom}
              yesIWantToUseGoogleMapApiInternals
            >
            </GoogleMapReact>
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