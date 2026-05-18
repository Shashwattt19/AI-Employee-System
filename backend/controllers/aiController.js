const axios = require("axios");
const Employee = require("../models/Employee");

exports.getRecommendation = async (req, res) => {

    try {

        const employees = await Employee.find();

        const prompt = `
        Analyze these employees and provide:

        1. Promotion recommendations
        2. Employee ranking
        3. Training suggestions
        4. Improvement feedback

        Employee Data:
        ${JSON.stringify(employees)}
        `;

        const response = await axios.post(

            "https://openrouter.ai/api/v1/chat/completions",

            {
                model: "openai/gpt-3.5-turbo",

                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            },

            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        res.status(200).json({
            success: true,
            recommendation:
                response.data.choices[0].message.content
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};