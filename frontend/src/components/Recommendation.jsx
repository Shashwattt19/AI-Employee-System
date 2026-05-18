import { useState } from "react";
import axios from "axios";

function Recommendation() {

    const [recommendation, setRecommendation] = useState("");

    const getRecommendation = async () => {

        const res = await axios.post(
            "http://localhost:5000/api/ai/recommend"
        );

        setRecommendation(
            res.data.recommendation
        );
    };

    return (

        <div>

            <h2>AI Recommendation</h2>

            <button onClick={getRecommendation}>
                Generate AI Recommendation
            </button>

            <br /><br />

            <textarea
                rows="15"
                cols="80"
                value={recommendation}
                readOnly
            />

        </div>
    );
}

export default Recommendation;