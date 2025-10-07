// File: Maps.jsx
import React, { useEffect, useRef } from "react";

function Maps() {
  const mapRef = useRef(null);

  useEffect(() => {
    if (!window.google) {
      console.error("Google Maps JavaScript API not loaded.");
      return;
    }

    const lat = 40.748817;
    const lng = -73.985428;
    const myLatlng = new window.google.maps.LatLng(lat, lng);

    const mapOptions = {
      zoom: 13,
      center: myLatlng,
      scrollwheel: false,
      zoomControl: true,
    };

    const map = new window.google.maps.Map(mapRef.current, mapOptions);

    const marker = new window.google.maps.Marker({
      position: myLatlng,
      map: map,
      animation: window.google.maps.Animation.DROP,
      title: "Light Bootstrap Dashboard PRO React!",
    });

    const contentString = `
      <div class="info-window-content">
        <h2>Light Bootstrap Dashboard PRO React</h2>
        <p>A premium Admin for React-Bootstrap, Bootstrap, React, and React Hooks.</p>
      </div>`;

    const infowindow = new window.google.maps.InfoWindow({
      content: contentString,
    });

    marker.addListener("click", () => {
      infowindow.open(map, marker);
    });
  }, []);

  return (
    <div style={{ height: "400px", width: "100%" }}>
      <div id="map" ref={mapRef} style={{ height: "100%", width: "100%" }} />
    </div>
  );
}

export default Maps;
