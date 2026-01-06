import "./App.css";
import Card from "./components/Card";
import Input from "./components/Input";
import Button from "./components/Button";
import { useState, useEffect } from "react";
import Resume from "./components/Resume";

function App() {
  // function to Handle changes in input

  const [userInfo, setUserInfo] = useState([
    {
      name: "Labu",
      email: "labubu@gmail.com",
      dob: "2026-01-22",
      education: [
        {
          id: 1,
          school: "NUS",
          startDate: "01/01/2024",
          endDate: "12/12/2024",
          educationHighlights: ["test", "test2"],
        },
        {
          id: 2,
          school: "NTU",
          startDate: "01/01/2024",
          endDate: "12/12/2024",
          educationHighlights: [],
        },
        {
          id: 3,
          school: "SMU",
          startDate: "01/01/2024",
          endDate: "12/12/2024",
          educationHighlights: [],
        },
      ],
    },
  ]);

  useEffect(() => {
    console.log("updated userinfo:", userInfo);
  }, [userInfo]);

  function handleChange(e) {
    const { name, value } = e.target;

    setUserInfo((prev) => {
      const updated = [...prev];

      updated[0] = { ...updated[0], [name]: value };

      return updated;
    });
  }

  function handleEducation(e, index) {
    const { name, value } = e.target;

    // console.log(userInfo[0].education);
    setUserInfo((prev) => {
      const updated = [...prev];

      updated[0].education[index] = {
        ...updated[0].education[index],
        [name]: value,
      };

      return updated;
    });
  }

  function removeEducation(indexToRemove) {
    setUserInfo((prev) => {
      const updated = [...prev];

      updated[0].education = updated[0].education.filter((educ, index) => {
        return educ.id !== indexToRemove;
      });

      return updated;
    });
    const check = userInfo[0].education.filter((_, index) => {
      return index !== indexToRemove;
    });

    console.log(check);
  }

  function updateEducationHighlight(
    educationIndex,
    educationHighlightIndex,
    e
  ) {
    const value = e.target.value;

    setUserInfo((prev) => [
      {
        ...prev[0],
        education: prev[0].education.map((edu, i) =>
          educationIndex === i
            ? {
                ...edu,
                educationHighlights: edu.educationHighlights.map((h, j) =>
                  j === educationHighlightIndex ? value : h
                ),
              }
            : edu
        ),
      },
    ]);
  }

  function addNewAchievement(educ, index) {
    setUserInfo((prev) => [
      {
        ...prev[0],
        education: prev[0].education.map((edu, i) =>
          i === index
            ? { ...edu, educationHighlights: [...edu.educationHighlights, " "] }
            : edu
        ),
      },
    ]);
  }

  return (
    <div className="app">
      <div className="inputs">
        <Card cardName="General Information">
          <Input
            type="text"
            label="Name"
            value={userInfo[0].name}
            id="name"
            name="name"
            handleChange={handleChange}
          ></Input>{" "}
          <Input
            type="email"
            label="email"
            value={userInfo[0].email}
            id="email"
            name="email"
            handleChange={handleChange}
          ></Input>{" "}
          <Input
            type="date"
            label="Date of Birth"
            value={userInfo[0].dob}
            id="dob"
            name="dob"
            handleChange={handleChange}
          ></Input>
        </Card>

        <Card cardName="Education">
          {userInfo[0].education.map((educ, index) => {
            return (
              <>
                <div className="educ-highlights">Education</div>
                {/* <b className="educ-highlights">Education {index + 1}</b> */}
                <Button
                  name="Remove Education"
                  handleClick={() => removeEducation(educ.id)}
                  index={index}
                  className={"educ-highlights-button"}
                >
                  test
                </Button>
                <Input
                  type="text"
                  label="Education"
                  value={educ.school}
                  id="education"
                  name="school"
                  handleChange={(e) => handleEducation(e, index)}
                ></Input>
                <Input
                  type="date"
                  label="Start Date"
                  value={educ.startDate}
                  id="education"
                  name="startDate"
                  handleChange={(e) => handleEducation(e, index)}
                ></Input>
                <Input
                  type="date"
                  label="End Date"
                  value={educ.endDate}
                  id="education"
                  name="endDate"
                  handleChange={(e) => handleEducation(e, index)}
                ></Input>
                <Button
                  name="Add New Achievment"
                  handleClick={() => addNewAchievement(educ, index)}
                  index={index}
                  className="add-new"
                >
                  test
                </Button>{" "}
                {educ.educationHighlights.map(
                  (educationHighlight, educationHighlightIndex) => (
                    <div className="achievement-item">
                      <Input
                        type="textarea"
                        className="educ-highlights"
                        value={educationHighlight}
                        id={educationHighlightIndex}
                        name={`Highlight `}
                        label={`Highlight `}
                        handleChange={(e) =>
                          updateEducationHighlight(
                            index,
                            educationHighlightIndex,
                            e
                          )
                        }
                      />
                      <Button
                        name="Remove Above Achievment"
                        className="educ-highlights-button"
                        handleClick={() =>
                          setUserInfo((prev) => [
                            {
                              ...prev[0],
                              education: prev[0].education.map((edu, i) =>
                                i === index
                                  ? {
                                      ...edu,
                                      educationHighlights:
                                        edu.educationHighlights.filter(
                                          (h, j) =>
                                            j !== educationHighlightIndex
                                        ),
                                    }
                                  : edu
                              ),
                            },
                          ])
                        }
                      >
                        X
                      </Button>
                    </div>
                  )
                )}
              </>
            );
          })}
        </Card>
      </div>
      <Resume userInfo={userInfo[0]} />
    </div>
  );
}

export default App;
