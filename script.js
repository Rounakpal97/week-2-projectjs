const countDisplay = document.getElementById("count");
    const errorMsg = document.getElementById("error");
    const decrementBtn = document.getElementById("decrement");
    const incrementBtn = document.getElementById("increment");
    const clearBtn = document.getElementById("clear");

    let count = 0;

    function updateDisplay() {
      countDisplay.textContent = count;
      if (count > 0) {
        clearBtn.style.display = "inline-block";
        errorMsg.style.display = "none";
      } else {
        clearBtn.style.display = "none";
      }
    }

    incrementBtn.addEventListener("click", () => {
      count++;
      updateDisplay();
    });

    decrementBtn.addEventListener("click", () => {
      if (count === 0) {
        errorMsg.style.display = "block";
      } else {
        count--;
        updateDisplay();
      }
    });

    clearBtn.addEventListener("click", () => {
      count = 0;
      updateDisplay();
    });

    updateDisplay();