"use client";

import { useEffect, useState } from "react";

type User = {
  id: string;
  username: string;
};

type AttendanceStatus = "Present" | "Absent";

export default function AddAttendance() {
  // 🔹 Users from API
  const [users, setUsers] = useState<User[]>([]);

  // 🔹 Your existing states
  const [selectedOption, setSelectedOption] = useState<{
    empName: string;
    id: string | null;
  } | null>(null);

  const [logs, setLogs] = useState<
    {
      empName: string;
      status: string;
      id: string;
      statusOption: string;
      statusValue: string | null;
    }[]
  >([]);

  const [filter, setFilter] = useState<"All" | AttendanceStatus>("All");

  // 🔹 Fetch users from /api/users
  useEffect(() => {
    fetch("/api/users")
      .then((res) => res.json())
      .then((data: { id: number; username: string }[]) => {
        setUsers(data.map((u) => ({ id: String(u.id), username: u.username })));
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // 🔹 Your existing empValue (unchanged except now using user.id)
  const empValue = (e: React.ChangeEvent<HTMLSelectElement>) => {
    let empName = e.target.selectedOptions[0].textContent || "";
    const id = e.target.value;
    setSelectedOption({ empName, id });

    const parent = document.getElementsByClassName("attends_but")[0];
    if (parent) {
      while (parent.firstChild) {
        parent.removeChild(parent.firstChild);
      }
    }

    let empdetail = { empName: empName, id: id };
    let metaInfo = { option: "", value: "" };
    const newDiv = document.createElement("div");
    newDiv.className = "attendDiv flex flex-col md:flex-row";
    parent.appendChild(newDiv);

    const subDiv = document.createElement("div");
    subDiv.className = "attend-option md:w-1/2 mr-4";
    newDiv.appendChild(subDiv);

    const newLabel = document.createElement("label");
    newLabel.textContent = "Choose Option";
    newLabel.className =
      "attend-label font-medium text-gray-900 text-lg dark:text-gray-900";
    subDiv.appendChild(newLabel);

    const presentButton = document.createElement("select");
    presentButton.options.add(new Option("Select", ""));
    presentButton.options.add(new Option("PRESENT", "PRESENT"));
    presentButton.options.add(new Option("ABSENT", "ABSENT"));
    presentButton.className =
      "present w-full px-4 py-2 mb-8  mr-4 bg-gray-800 font-bold text-white rounded hover:bg-gray-500";
    presentButton.onchange = () => addopt(empdetail, presentButton.value);
    subDiv.appendChild(presentButton);
  };

  const addopt = (empdetail, status) => { // Function to handle Extra and Less button clicks
    let vals; // Declare a variable to hold the option value

    const parent = document.querySelector('.attendDiv'); // Get the parent element
    if (parent) { // Check if the parent element exists
      const children = Array.from(parent.children); // Get all child elements of the parent
      for (let i = 1; i < children.length; i++) { // Start from index 1 to skip the first child
        parent.removeChild(children[i]);
      }
    }
    const extraDiv = document.createElement('div'); // Create a new div element
    extraDiv.className = 'extra-div  md:w-1/2 mr-4'; // Set the div class
    parent.appendChild(extraDiv); // Append the new div to the parent element

    const lessDiv = document.createElement('div'); // Create a new div element
    lessDiv.className = 'less-div  md:w-1/2 mr-4 '; // Set the div class
    parent.appendChild(lessDiv); // Append the new div to the parent element

    const subDiv = document.createElement('div'); // Create a new div element
    subDiv.className = 'sub-div grid md:w-1/2 '; // Set the div class
    parent.appendChild(subDiv); // Append the new div to the parent element

    const extralabel = document.createElement('label'); // Create the extra label element
    extralabel.textContent = 'Extra'; // Set the label text
    extralabel.className = 'extra-label font-medium text-gray-900 text-lg dark:text-gray-900'; // Set the label attributes as className
    extraDiv.appendChild(extralabel); // Append the label element to the extraDiv

    const extrainput = document.createElement('input'); // Create the extra input element
    extrainput.type = 'number'; // Set the input type to number
    extrainput.step = '0.1'; // Set the input step
    extrainput.placeholder = 'Enter Extra value'; // Set the input placeholder
    extrainput.className = 'extra-input  w-full h-10 0 px-4 py-2 mb-4 bg-gray-800 font-bold text-white rounded hover:bg-gray-500'; // Set the input attributes as className
    extraDiv.appendChild(extrainput); // Append the extra input element to the extraDiv

    const lesslabel = document.createElement('label'); // Create the less label element
    lesslabel.textContent = 'Less'; // Set the label text
    lesslabel.className = 'less-label font-medium text-gray-900 text-lg dark:text-gray-900'; // Set the label attributes as className
    lessDiv.appendChild(lesslabel); // Append the label element to the lessDiv

    const lessinput = document.createElement('input'); // Create the less input element
    lessinput.type = 'number'; // Set the input type to number
    lessinput.step = '0.1'; // Set the input step
    lessinput.placeholder = 'Enter Less value'; // Set the input placeholder
    lessinput.className = 'less-input  w-full h-10 px-4 py-2 mb-4 bg-gray-800 font-bold text-white rounded hover:bg-gray-500 '; // Set the input attributes as className
    lessDiv.appendChild(lessinput); // Append the less input element to the lessDiv

    // create a submit button

    const submitBtn = document.createElement('button'); // Create the submit button
    submitBtn.textContent = 'Submit'; // Set the button text
    submitBtn.className = 'submit-btn px-4 py-2 h-10 mt-7 bg-blue-500 text-white font-bold rounded hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition'; // Set the button attributes as className
    submitBtn.disabled = true; // Disable the submit button
    subDiv.appendChild(submitBtn); // Append the submit button to the parent

    const elements = document.querySelectorAll("input"); // Select all input elements
    elements.forEach((input) => {
      input.onchange = () => {
        if (extrainput.value > "0" && lessinput.value > "0") { // Make sure both inputs are available, or verifying that both input have value more then 0 if available then execute this block
          submitBtn.disabled = false;
          const metaInfo = {
            extra_value: extrainput.value,
            less_value: lessinput.value,
          };

          submitBtn.onclick = async () => {
            // Get values
            const extraVal = extrainput.value || "0";
            const lessVal = lessinput.value || "0";

            try {
              // Send POST request to App Router API
              const res = await fetch("/api/attendance", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  userId: empdetail.id,
                  status,
                  extra: extraVal,
                  less: lessVal,
                }),
              });

              const data = await res.json();

              if (res.ok) {
                alert(`${empdetail.empName} attendance saved!`);

                // Update frontend logs table
                setLogs((prevLogs) => [
                  ...prevLogs,
                  {
                    empName: empdetail.empName,
                    id: empdetail.id,
                    status,
                    statusOption: extraVal,
                    statusValue: lessVal,
                  },
                ]);

                // Clear inputs
                extrainput.value = "";
                lessinput.value = "";
                submitBtn.disabled = true;
              } else {
                alert(`Error: ${data.error}`);
              }
            } catch (err) {
              console.error("Upload error:", err);
              alert("Failed to upload attendance. Check console.");
            }
          };
        } else {
          submitBtn.disabled = true; // Optionally disable again if condition not met
        }
      };
    });

  };

  const attend = (emp: { empName: string; id: string | null }, status: string, metaInfo: { extra_value: string; less_value: string }) => { // Function to handle attendance submission
    let isDuplicate = false; // set Flag to check for duplicate entries

    setLogs(prevLogs => { // callback function for Update the attendance logs if employee Attendance Not exists
      const parent = document.getElementsByClassName('attends_but')[0]; // Get the parent element
      if (parent) { // Check if the parent element exists
        while (parent.firstChild) { // get all children elements till available from the parent element
          parent.removeChild(parent.firstChild); // Remove all child elements from the parent
        }
      }
      const alreadyExists = prevLogs.some(log => log.id === emp.id); // Check if attendance log already exists for the employee and set return value into variable

      if (alreadyExists) { // If attendance log already exists
        isDuplicate = true; // Mark that duplicate exists and change the flag status/value as true
        return prevLogs; // return back to the existing logs
      }

      const newEntry = { // create new attendance log entry as object if entry not exists
        empName: emp.empName,
        id: emp.id,
        status: status,
        statusOption: metaInfo.extra_value,
        statusValue: metaInfo.less_value
      };

      return [...prevLogs, newEntry]; // return the updated logs with the new entry
    });

    setTimeout(() => {    // Delay the alert to next tick so state update is done
      if (isDuplicate) { // If duplicate entry was found
        alert(`${emp.empName} is already marked.`); // Show alert for duplicate entry
      }
    }, 0);// check after 0 milliseconds (next tick)/ next click
  };

  const filteredLogs = logs.filter((log) => {
    if (filter === "All") return true;
    return log.status === filter;
  });

  return (
    <div className="max-w-full mx-auto mr-10 ml-10 mt-10">
      {/* --- Employee Selection Section --- */}
      <div className="p-4 bg-white dark:bg-gray-300 rounded shadow">
        <label
          htmlFor="options"
          className="block text-lg font-medium text-gray-900 dark:text-gray-900 mb-2"
        >
          Choose an employee:
        </label>

        <select
          id="options"
          value={selectedOption?.id || ""}
          onChange={empValue}
          className="block w-full px-4 py-2 text-gray-800 dark:text-white bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">SELECT</option>
          {users.map((user) => (
            <option key={user.id} value={user.id}>
              {user.username}
            </option>
          ))}
        </select>

        {/* Action Buttons */}
        <div className="attends_but mt-4 flex "></div>
      </div>

      <div className="mt-10 p-4 bg-white dark:bg-gray-200 rounded shadow">
        {/* <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">Attendance Log</h2>
          <select value={filter} onChange={(e) => setFilter(e.target.value as "All" | AttendanceStatus)} className="px-3 py-1 border rounded-md" >
            <option value="All">All</option>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>
        </div> */}

        {filteredLogs.length > 0 ? ( // Check if there are any logs to display
          <div className="overflow-hidden rounded-lg shadow-md bg-white ring-1 ring-gray-200">
            <table className="min-w-full text-left border border-gray-300">
              <thead className="bg-gray-100 ">
                <tr className=''>
                  <th className="py-2 px-4 border-b">#</th>
                  <th className="py-2 px-4 border-b">Employee ID</th>
                  <th className="py-2 px-4 border-b">Employee Name</th>
                  <th className="py-2 px-4 border-b">Status</th>
                  <th className="py-2 px-4 border-b">Extra Value</th>
                  <th className="py-2 px-4 border-b">Less value</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log, index) => ( // Map over the filtered logs to create table rows
                  <tr key={index} className={` ${log.status === "PRESENT" ? "bg-green-700 hover:bg-green-500 text-white" : "bg-red-700 hover:bg-red-500 text-white"}`}>
                    <td className="py-2 px-4 border-b">{index + 1}</td>
                    <td className="py-2 px-4 border-b">{log.id}</td>
                    <td className="py-2 px-4 border-b">{log.empName}</td>
                    <td className="py-2 px-4 border-b">{log.status}</td>
                    <td className="py-2 px-4 border-b">{log.statusOption}</td>
                    <td className="py-2 px-4 border-b">{log.statusValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600">No attendance records found.</p>
        )}
      </div>
    </div>
  );
}
