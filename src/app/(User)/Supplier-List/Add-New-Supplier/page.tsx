"use client";
import React, { useState, useEffect, useRef, useMemo } from "react"; // import react library from react with react hooks
import FormHeader from '../../heads/page'; // import form header from another component
import { useCountry } from '@/countryContext/countrylist'; // use global variable value inside the children component linked with Context Provider in anywhere in App 


export default function AddNewSupplier() {
  const { countries } = useCountry(); // Access country data from context
  const [selectedRegion, setSelectedRegion] = useState(""); // State to hold the selected region
  const [selectedCountry, setSelectedCountry] = useState(""); // State to hold the selected country

  const [contacts, setContacts] = useState([""]); // State to hold the list of contact numbers
  const [contactNumber, setContactNumber] = useState<string[]>([]); // State to hold the current contact number input with country code
  const CodeRef = useRef(null); // Ref for the select code field

  const [ProValue, setProValue] = useState(""); // State to hold the current input value
  const ProRef = useRef(null); // Ref for the input field
  const [Protags, setProTags] = useState<string[]>([]); // State to hold the list of tags

  const [inputValue, setInputValue] = useState(""); // State to hold the current input value
  const inputRef = useRef(null); // Ref for the input field
  const [tags, setTags] = useState<string[]>([]); // State to hold the list of tags


  const opt = [];
  const opt_year = [];
  const currentYear = new Date().getFullYear();
  for (let i = 75; i <= 95; i++) {
    opt.push(
      <option key={i} value={`+${i}`}>
        +{i}
      </option>
    );
  }

  for (let j = currentYear; j >= 1975; j--) {
    opt_year.push(
      <option key={j} value={`${j}`}>
        {j}
      </option>
    );
  }

  const resetFormStates = () => {
    setSelectedRegion("");
    setSelectedCountry("");
    setContacts([""]);
    setContactNumber([]);
    setProValue("");
    setProTags([]);
    setInputValue("");
    setTags([]);
  };

  const handleContactChange = (index, value) => {// function to handle changes in contact fields
    const updated = [...contacts]; //update contact number field value
    const update = [...contactNumber]; //update contact number field value
    let code = CodeRef.current?.value; // Get the country code from the corresponding select element
    update[index] = code + " " + value;
    setContactNumber(update);
    updated[index] = value; // Set the value at the specific index
    setContacts(updated); // Update the state with the new array
  };

  const addContactField = () => { // Add a new contact number field
    setContacts([...contacts, ""]); // Append an empty string to the contacts array
  };

  const removeContactField = (index) => { // Remove a contact number field at a specific index
    setContacts(contacts.filter((_, i) => i !== index)); // Filter out the tag at the specified index where idx is not equal to index keep the record in array and if its equal then remove and set the state with updated array
  };


  const handleKeyUp = (e) => { // event function or Handle key down events in the input field

    if (e.key === "Enter" || e.key === ",") { // Check if the pressed key is Enter or Comma
      e.preventDefault(); // Prevent the default action of the key press
      // Add tag if input is not empty and not a duplicate
      const trimmed = ProValue.trim(); // Trim whitespace from the input value
      if (trimmed && !Protags.includes(trimmed)) { // Check if the trimmed input is not empty and not already in the tags array
        setProTags([...Protags, trimmed]); // Add the trimmed input to the tags array
        setProValue(""); //  clears the input field after adding the tag
      }
    } /* its optional if required then add this feature /* else if (e.key === "Backspace" && inputValue === "") { // Check if the pressed key is Backspace and the input field is empty
      setTags(tags.slice(0, -1)); // Optional: remove last added tag from the tags array
    } */
  };

  const removeProTag = (indexToRemove) => { // Remove a tag at a specific index
    setProTags(Protags.filter((_, idx) => idx !== indexToRemove)); // Filter out the tag at the specified index where idx is not equal to index keep the record in array and if its equal then remove and set the state with updated array
  };


  const handleKeyDown = (e) => { // event function or Handle key down events in the input field
    if (e.key === "Enter" || e.key === ",") { // Check if the pressed key is Enter or Comma
      e.preventDefault(); // Prevent the default action of the key press
      // Add tag if input is not empty and not a duplicate
      const trimmed = inputValue.trim(); // Trim whitespace from the input value
      if (trimmed && !tags.includes(trimmed)) { // Check if the trimmed input is not empty and not already in the tags array
        setTags([...tags, trimmed]); // Add the trimmed input to the tags array
        setInputValue(""); //  clears the input field after adding the tag
      }
    } /* its optional if required then add this feature /* else if (e.key === "Backspace" && inputValue === "") { // Check if the pressed key is Backspace and the input field is empty
      setTags(tags.slice(0, -1)); // Optional: remove last added tag from the tags array
    } */
  };

  const removeTag = (indexToRemove) => { // Remove a tag at a specific index
    setTags(tags.filter((_, idx) => idx !== indexToRemove)); // Filter out the tag at the specified index where idx is not equal to index keep the record in array and if its equal then remove and set the state with updated array
  };

  const formSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    let hasEmpty = false;
    const elements = form.querySelectorAll("input, select, textarea");

    elements.forEach((item) => {
      const formElement = item as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
      if (formElement.value.trim() === "") {
        hasEmpty = true;
        formElement.classList.add("border-orange-500", "border-2");
      } else {
        formElement.classList.remove("border-orange-500", "border-2");
      }
    });

    if (hasEmpty) {
      console.warn("Form has empty fields. Submission halted.");
      return;
    }

    type FormFields = {
      fname: string;
      lname: string;
      email: string;
      com_address: string;
      com_website: string;
      country: string;
      since: string;
      tax_id: string;
      legal_source: string;
      vendor_type: string;
      contact_details: string;
      certification: string;
      product_deals: string;
    };

    const formData = new FormData(form);

    const data: FormFields = {
      fname: String(formData.get('fname') ?? ''),
      lname: String(formData.get('lname') ?? ''),
      email: String(formData.get('email') ?? ''),
      com_address: String(formData.get('com_address') ?? ''),
      com_website: String(formData.get('com_website') ?? ''),
      country: String(formData.get('country') ?? ''),
      since: String(formData.get('since') ?? ''),
      tax_id: String(formData.get('tax_id') ?? ''),
      legal_source: String(formData.get('legal_source') ?? ''),
      vendor_type: String(formData.get('vendor_type') ?? ''),
      contact_details: String(formData.get('contact_details') ?? ''),
      certification: String(formData.get('certification') ?? ''),
      product_deals: String(formData.get('product_deals') ?? ''),
    };

    try {
      const response = await fetch("/api/suppliar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        try {
          const result = await response.json();
          alert("Supplier Added !!");

          form.reset();        // reset native form inputs
          resetFormStates();   // clear React state manually

          // Optionally, log result:
          // console.log("Response:", result);
        } catch {
          alert("Something went wrong while parsing response!");
          console.error("Response was successful but no JSON returned.");
        }
      } else {
        console.error("Server returned an error:", response.status, response.statusText);
        const errorBody = await response.text();
        console.error("Error response body:", errorBody);
      }
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };


  const regions = useMemo(() => { // Extract unique regions from countries
    const regionSet = new Set(countries.map(c => c.region)); // Extract unique regions from the countries data using Set to avoid duplicates
    return Array.from(regionSet); // Convert the Set back to an array and return it
  }, [countries]); // Only re-run when countries change

  const filteredCountries = useMemo(() => { // Filter countries based on selected region
    if (!selectedRegion) return countries; // If no region is selected, return all countries
    return countries.filter(c => c.region === selectedRegion); // Filter countries by selected region
  }, [selectedRegion, countries]); // Re-run when region or countries change

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="supplier-form">
        <div className="header-part"><FormHeader /></div> {/* form header component */}
        <div className=" p-10 w-full max-w-4xl rounded shadow-2xl">
          <form className="space-y-6" onSubmit={formSubmit}> {/* start form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div> {/* First Name */}
                <label className="block mb-2 font-medium">First Name</label>
                <input type="text" name="fname" className="w-full h-10 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  placeholder="Enter First Name" />
              </div>
              <div> {/* Last Name */}
                <label className="block mb-2 font-medium">Last Name</label>
                <input name="lname" className="w-full h-10 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  placeholder="Enter Last Name" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div> {/* Email */}
                <label className="block mb-1 font-medium">Email</label>
                <input type="email" name="email" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" placeholder="Enter Vendor Email Id" />
              </div>
              <div> {/* Contact Number(s) */}
                <label className="block mb-1 font-medium">Contact Number(s)</label>
                {contacts.map((contact, index) => ( // Map over contact numbers to create input fields
                  <div key={index} className="flex items-center mb-2"> {/* // Container for each contact input and remove button */}
                    <select name={`c_code_${index}`} ref={CodeRef} className={`c_code_${index} w-20 border border-gray-300 rounded-l px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700`} >
                      <option value="">Code</option>
                      {opt}{/* country code options */}
                    </select>
                    <input type="tel" name={`contact_${index}`} className="w-full ml-5 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" placeholder={`Contact number ${index + 1}`}
                      value={contact} onChange={(e) => handleContactChange(index, e.target.value)} /> {/* // Input contact Number field with next */}

                    {/* contact remove button */}
                    {contacts.length > 1 && ( // Show remove button only if more than one contact field exists
                      <button type="button" onClick={() => removeContactField(index)}
                        className="ml-2 text-red-600 font-bold border border-red-600 px-2 rounded hover:bg-red-600 hover:text-white transition" > {/* input field remove button */}
                        x
                      </button>
                    )} {/* // End of remove button conditional rendering */}
                  </div>
                ))} {/* // End of Input Contact Number rendering */}

                {/* Add New Number button */}
                <button type="button" onClick={addContactField}
                  className="text-blue-600 border border-blue-700 rounded p-1 hover:bg-blue-700 hover:text-white  mt-1 text-sm font-medium transition" >
                  + Add New Number  {/* button for add new contact number if needed */}
                </button>
              </div>
              {/* Hidden input field for contact details */}
              <input type="hidden" name={`contact_details`} value={contactNumber} /> {/* // Hidden input field to hold full contact number with country code */}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div> {/* company website */}
                <label className="block mb-1 font-medium">Company Website (If Any)</label>
                <input type="url" name="com_website" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" placeholder="Enter company Address" />
              </div>
              <div> {/* Region */}
                <label className="block mb-1 font-medium">Region</label>
                <select name="region" value={selectedRegion} onChange={(e) => { setSelectedRegion(e.target.value); setSelectedCountry(""); }} className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" >
                  <option value="">-- Select Region --</option>
                  {regions.filter((region): region is string => typeof region === 'string') // set region type as string
                    .map((region, index) => ( // Map through regions to create options
                      <option key={index} value={region}>
                        {region}
                      </option>
                    ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div> {/* Country */}
                <label className="block mb-1 font-medium">Country</label>
                <select name="country" value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)} disabled={!selectedRegion} className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" >
                  <option value="">-- Select Country --</option>
                  {filteredCountries.map((country, index) => ( // Map through filtered countries to create options
                    <option key={index} value={country.name}>
                      {country.name} {/* country name from api object */}
                    </option>
                  ))}
                </select>
              </div>
              <div> {/* Company Address */}
                <label className="block mb-1 font-medium">Company Address</label>
                <textarea name="com_address" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" placeholder="Enter company Address" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div> {/* Vendor Type */}
                <label className="block mb-1 font-medium">Type of Vendor</label>
                <select name="vendor_type" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" >
                  <option value="">Type of Business</option>
                  <option value="Manufacturer">Manufacturer</option>
                  <option value="Wholesaler">Wholesaler</option>
                  <option value="Retailer">Retailer</option>
                  <option value="Service Provider">Service Provider</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div> {/* Legal Structure */}
                <label className="block mb-1 font-medium">Legal Structure</label>
                <select name="legal_source" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" >
                  <option value="">-- Select Legal Structure --</option>
                  <option value="Proprietorship">Proprietorship</option>
                  <option value="Corporation">Corporation</option>
                  <option value="Partnership">Partnership</option>
                  <option value="LLC">LLC</option>
                  <option value="Corporative">Corporative</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div> {/* Vendor which product is Deals in */}
                <label className="block mb-1 font-medium">Deals in Product </label>
                <div className="flex flex-wrap items-center gap-2  px-2 py-2 " onClick={() => ProRef.current.focus()} >
                  <input ref={ProRef} type="text" value={ProValue} onChange={(e) => setProValue(e.target.value)} onKeyDown={handleKeyUp} placeholder="Press Enter After Product Name " className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" />
                  <input type="hidden" name="product_deals" value={Protags} />
                  {Protags.map((tag, idx) => ( // Map through product tags
                    <span key={idx} className="flex items-center bg-blue-100 text-blue-700 rounded px-2 py-1 text-sm" >
                      {tag} {/* Product tag */}
                      {/* button for remove tags */}
                      <button type="button" onClick={() => removeProTag(idx)} className="ml-1 text-blue-500 hover:text-blue-800" > &times; </button>
                    </span>
                  ))} {/* // End of Tag rendering */}
                </div>
              </div>
              <div> {/* Tax-Id / Registration Number */}
                <label className="block mb-1 font-medium">Tax-Id / Registeration Number</label>
                <input type="text" name="tax_id" className="inp w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" placeholder="Enter Vendor Registeration Number" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>{/* Certification (If Any) */}
                <label className="block mb-1 font-medium">Certification</label>
                <div className="flex flex-wrap items-center gap-2  px-2 py-2 " onClick={() => inputRef.current.focus()} >
                  <input ref={inputRef} type="text" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={handleKeyDown} placeholder="Press Enter After Product Name " className="inp w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" />
                  <input type="hidden" name="certification" value={tags} />
                  {tags.map((tag, idx) => ( // Map through certification tags
                    <span key={idx} className="flex items-center bg-blue-100 text-blue-700 rounded px-2 py-1 text-sm" >
                      {tag} {/* Certification tag */}
                      {/* tags Removal Buttons */}
                      <button type="button" onClick={() => removeTag(idx)} className="ml-1 text-blue-500 hover:text-blue-800" > &times; </button>
                    </span>
                  ))} {/* // End of Tag rendering */}
                </div>
              </div>
              <div> {/* From Since */}
                <label className="block mb-1 font-medium">From Since</label>
                <div className="flex flex-wrap items-center gap-2  px-2 py-2 ">
                  <select name="since" className="inp w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700" >
                    <option value="">----Select----</option>
                    `{opt_year}`
                  </select>
                </div>
              </div>
            </div>
            {/* Submit Button */}
            <button type="submit" name="submit" className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition" >
              Register
            </button>
          </form> {/* end of Form */}
        </div>
      </div>
    </div>
  );

}