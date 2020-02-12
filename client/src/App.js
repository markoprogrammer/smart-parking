import React, { Component } from 'react';
import GoogleMapReact from 'google-map-react';
import axios from 'axios';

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
      if(process.env.REACT_APP_API) {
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
    return (
      // Important! Always set the container height explicitly
      <div style={{ height: '100vh', width: '100%' }}>
        <GoogleMapReact
          bootstrapURLKeys={{ key: 'AIzaSyCQDmbFI-GQiniBNFEG40GE007ZUuOY6Uc' }}
          defaultCenter={this.props.center}
          defaultZoom={this.props.zoom}
          yesIWantToUseGoogleMapApiInternals
        >
        </GoogleMapReact>
      </div>
    );
  }
}

export default SimpleMap;