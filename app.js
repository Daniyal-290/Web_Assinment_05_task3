// DOM elements
var form = document.getElementById("dynamicForm");
var submitBtn = document.getElementById("submitBtn");

// Add click event for submit
submitBtn.addEventListener("click", validateForm);

// Function to add fields dynamically
function addField(type) {
  // Use switch to determine what to add
  switch (type) {
    case "text":
      var textField = document.createElement("input");
      textField.setAttribute("type", "text");
      textField.setAttribute("placeholder", "Enter text");
      textField.className = "form-field";
      form.appendChild(textField);
      break;

    case "email":
      var emailField = document.createElement("input");
      emailField.setAttribute("type", "email");
      emailField.setAttribute("placeholder", "Enter email");
      emailField.className = "form-field";
      form.appendChild(emailField);
      break;

    case "dropdown":
      var select = document.createElement("select");
      select.className = "form-field";
      var option1 = document.createElement("option");
      option1.text = "Select an option";
      option1.value = "";
      select.add(option1);

      var option2 = document.createElement("option");
      option2.text = "Option 1";
      option2.value = "Option 1";
      select.add(option2);

      var option3 = document.createElement("option");
      option3.text = "Option 2";
      option3.value = "Option 2";
      select.add(option3);

      form.appendChild(select);
      break;

    default:
      alert("Invalid field type");
      break;
  }
}

// Function to validate all fields
function validateForm(event) {
  event.preventDefault(); // prevent form reload

  var allFields = document.getElementsByClassName("form-field");
  var valid = true;

  try {
    for (var i = 0; i < allFields.length; i++) {
      var field = allFields[i];
      field.style.border = "1px solid #ccc"; // reset border

      // Validation based on input type
      if (field.tagName === "INPUT") {
        if (field.type === "text") {
          if (field.value.trim() === "") {
            field.style.border = "2px solid red";
            throw "Text field cannot be empty!";
          }
        }
        else if (field.type === "email") {
          var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
          if (!emailPattern.test(field.value)) {
            field.style.border = "2px solid red";
            throw "Please enter a valid email address!";
          }
        }
      } 
      else if (field.tagName === "SELECT") {
        if (field.value === "") {
          field.style.border = "2px solid red";
          throw "Please select a value from the dropdown!";
        }
      }
    }

    alert("✅ All fields are valid!");
  }
  catch (error) {
    alert("Error: " + error);
    valid = false;
  }
}
