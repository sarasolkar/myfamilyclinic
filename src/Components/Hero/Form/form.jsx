import { useState } from "react";
import './form.css';
function BookingForm(){
    const[name,setName] = useState("");
    const[number,setNumber] = useState("");
    const[service,setService] = useState("");
    const[agree,setAgree] = useState(false);
    const[nameError,setNameError] = useState("");

    function handleSubmit(e){
        e.preventDefault();

        if (name.trim() === "" || name.trim().toLowerCase() === "null") {
            setNameError("Please enter a valid name");
            return;
        }
        if (number.length !== 10) {
            alert("Please enter a valid 10-digit mobile number");
            return;
        }
        if (service === "") {
            alert("Please select a service");
            return;
        }

        alert('Thanks for submitting the form');
        setName("");
        setNumber("");
        setService("");
        setAgree(false);
        setNameError("");
    }
    return(
        <form className="booking-form" onSubmit={handleSubmit}>
            <p className="form-title">Book an Appointment</p>
            <p className="form-info">Share a few details and our team will contact you to discuss appointment availability.</p>
            <div className="disclaimer">
                Preview mode: online enquiry delivery is not connected. Please use phone or WhatsApp instead.
            </div>
            <div className="form-div1">
                <div className="form-field">
                    <label>Full Name *</label>
                    <input
                        type="text"
                        maxLength={50}
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e)=>{
                            setName(e.target.value.replace(/[^\p{L}\s.'-]/gu, ""));
                            setNameError("");
                        }}
                        required
                    ></input>
                    {nameError && <p className="form-error">{nameError}</p>}
                </div>
                <div className="form-field">
                    <label>Mobile Number *</label>
                    <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        pattern="[0-9]{10}"
                        title="Enter a 10-digit mobile number"
                        placeholder="Enter your 10-digit mobile"
                        value={number}
                        onChange={(e)=>setNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        required
                    ></input>
                </div>
            </div>

            <div className="form-field">
                <label>Which service do you need? *</label>
                <select value={service} onChange={(e)=>setService(e.target.value)} required>
                    <option value="">Select a service</option>
                    <option value="dental">Dental Care</option>
                    <option value="physio">Physiotherapy</option>
                    <option value="mens-health">Men’s Health</option>
                    <option value="family-healthcare">Family Healthcare</option>
                </select>
            </div>

            <label className="form-check">
                <input type="checkbox" checked={agree} onChange={(e)=>setAgree(e.target.checked)} required></input>
                <span>
                     I agree that My Family Clinic may contact me about this appointment enquiry. <a href="#privacy">Privacy Notice</a>
                </span>
            </label>

            <div className="form-pills">
                <span>Dental Care</span>
                <span>Physiotherapy</span>
                <span>Wellness</span>
            </div>

            <button type="submit" className="form-button">
                <span>Book an Appointment</span>
                <span>➜</span>
            </button>

            <div className="form-links">
                <a href="tel:+919320846211">Call Us</a>
                <a href="https://wa.me/919320846211" target="_blank" rel="noreferrer">WhatsApp Us</a>
                <a href="#directions">Get Directions</a>
            </div>

            <div className="form-footer">
                <span>My Family Clinic - Complete Health Centre</span>
                <span>Tagore Nagar - 1, Vikhroli East</span>
            </div>
        </form>
    );
}
export default BookingForm;