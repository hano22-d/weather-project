import {
  Button,
  Card,
  CardContent,
  Container,
  createTheme,
  Typography,
} from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";

import { ThemeProvider } from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";
import "./App.css";
import "@fontsource/almarai";

import { useTranslation } from 'react-i18next';

import { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";
import "moment/locale/ar";
moment.locale("ar")



let cansAxsios = null;

function App() {

  const {t} = useTranslation()

  const theme = createTheme({
    typography: {
      fontFamily: `"Almarai", sans-serif`,
    },
  });

  const [temp, setTemp] = useState({
    number: null,
    description: "",
    min: 0,
    max: 0,
    icon: null,
  });

   const [dateTime,setDate] = useState("")
  useEffect(() => {

    setDate(moment().format('MMMM Do YYYY, h:mm:ss a'));
    // Make a request for a user with a given ID
    axios
      .get(
        "https://api.openweathermap.org/data/2.5/weather?lat=37.1025&lon=40.924664&appid=7bc2bcb5b41418c481cb78fe1b994262",
        {
          cancelToken: new axios.CancelToken((c) => {
            cansAxsios = c;
          }),
        }
      )
      .then(function (response) {
        // handle success
        console.log(response.data);
        const responseTemp = Math.round(response.data.main.temp - 272.15);
        const min = Math.round(response.data.main.temp_min - 272.15);
        const max = Math.round(response.data.main.temp_max - 272.15);
        const description = response.data.weather[0].description;
        const responseIcon = response.data.weather[0].icon;
        setTemp({
          number: responseTemp,
          description: description,
          min: min,
          max: max,
           icon: `https://openweathermap.org/img/wn/${responseIcon}@2x.png`
        });
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      });

    return () => {
      console.log("cansling");
      cansAxsios();
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth={false}>
        {/*card*/}
        <Card sx={{ bgcolor: " rgba(255, 255, 255, 0.47)", width: 550 }}>
          <CardContent>
            {/*city & time*/}
            <div
              style={{
                display: "flex",
                direction: "rtl",
                alignItems: "end",
                justifyContent: "start",
                gap: 5,
              }}
            >
              <Typography variant="h1">{t("hello world")}</Typography>
              <Typography>{dateTime}</Typography>
            </div>
            {/*==city & time==*/}

            <hr />

            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                alignContent: "center",
                direction: "rtl",
              }}
            >
              {/*degree &description*/}
              <div>
                {/*temp*/}
                <div style={{ display: "flex" }}>
                  <Typography variant="h1" textAlign={"center"}>
                    {temp.number}
                  </Typography>
                  <img src={temp.icon} alt="" />
                </div>
                {/*==temp==*/}

                <Typography variant="h6">{temp.description}</Typography>
                {/*min & max*/}
                <div
                  style={{ display: "flex", justifyContent: "space-evenly" }}
                >
                  <h5>الصغرى: {temp.min}</h5>
                  <h5>الكبرى: {temp.max}</h5>
                </div>
                {/*==min & max==*/}
              </div>
              {/*==degree &description==*/}

              <CloudIcon sx={{ color: "white", fontSize: "200px" }} />
            </div>
          </CardContent>
        </Card>
        {/*==card==*/}

        <Button variant="outlined" sx={{ mt: 2, color: "#111" }}>
          إنجليزي
        </Button>
      </Container>
    </ThemeProvider>
  );
}

export default App;
