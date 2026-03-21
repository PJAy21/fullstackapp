import { React, useState, useEffect } from "react";
import AxiosInstance from "./Axios";
import { Box, Typography } from "@mui/material";
import AddBoxIcon from "@mui/icons-material/AddBox";
import TextForm from "./forms/TextForms";
import SelectForm from "./forms/SelectForm";
import MultiSelectForm from "./forms/MultiSelectForm";
import DescriptionForm from "./forms/DescriptionForm";
import Button from "@mui/material/Button";

const Create = () => {
  const [country, setCountry] = useState([]);
  const [league, setLeague] = useState([]);
  const [characteristics, setCharacteristics] = useState([]);

  console.log("Country", country);
  console.log("League", league);
  console.log("Characteristics", characteristics);

  const GetData = () => {
    AxiosInstance.get(`country/`).then((res) => {
      setCountry(res.data);
    });

    AxiosInstance.get(`league/`).then((res) => {
      setLeague(res.data);
    });

    AxiosInstance.get(`characteristics/`).then((res) => {
      setCharacteristics(res.data);
    });
  };

  useEffect(() => {
    GetData();
  }, []);

  return (
    <div>
      <Box className={"TopBar"}>
        <AddBoxIcon />
        <Typography
          sx={{ marginLeft: "10px", fontWeight: "bold" }}
          variant="subtitle2"
        >
          Create a new Club
        </Typography>
      </Box>

      <Box className={"FormBox"}>
        <Box className={"FormArea"}>
          <TextForm label={"Club Name"} />
          <Box sx={{ marginTop: "20px" }}>
            <TextForm label={"City"} />
          </Box>
          <Box sx={{ marginTop: "20px" }}>
            <SelectForm label={"League"} options={league} />
          </Box>

          <Box sx={{ marginTop: "20px" }}></Box>
          <Button variant="contained" fullWidth>Submit</Button>
        </Box>

        <Box className={"FormArea"}>
          <SelectForm label={"Country"} options={country} />
          <Box sx={{ marginTop: "20px" }}>
            <TextForm label={"Attendance"} />
          </Box>
          <Box sx={{ marginTop: "20px" }}>
            <MultiSelectForm
              label={"Charateristics"}
              options={characteristics}
            />
          </Box>
        </Box>

        <Box className={"FormArea"}>
          <DescriptionForm label={"Description"} rows={8} />
        </Box>
      </Box>
    </div>
  );
};

export default Create;
