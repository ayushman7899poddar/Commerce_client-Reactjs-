import Axios from "./Axios";
import SummaryApi from "../common/SummaryApi";

export const generateAiMessage = async ({ messagePurpose, maxLength = 300 }) => {
  const response = await Axios({
    ...SummaryApi.generateAiMessage,
    data: { messagePurpose, maxLength },
  });
  return response.data;
};

export default generateAiMessage;
