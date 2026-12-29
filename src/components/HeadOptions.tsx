import { Helmet } from "react-helmet-async";
import homeData from "../data/home.json";

export default function HeadOptions() {
  return (
    <Helmet>
      <title>{homeData.name[1]} | Senior Full-Stack Developer &amp; AI Automation Architect</title>
      <meta name="description" content={homeData.description} />
    </Helmet>
  );
}
