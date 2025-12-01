const type = document.querySelector(".type-drink");
const customerName = document.getElementById("nameInput");
const drink = document.getElementById("drinkSelect");
const extra = document.getElementById("extraInput");
const listOrder = document.getElementById("ordersUl");
const error = document.querySelector(".errormsg");

function submitOrder() {

    // Name Input
    const customerNameValue = customerName.value.trim();
    let customer = customerNameValue || "کاربر ناشناس";

    // Drink Select
    const drinkValue = drink.value;
    if (!drinkValue) {
        error.textContent = "لطفا نوع نوشیدنی را انتخاب کنید.";
        return;
    } else {
        error.textContent = "";
        type.innerText = `انتخاب شما : ${drinkValue}`;

        // Extra Input
        const extraBox = extra.value;
        let additives = extraBox
            ? extraBox.split(",")
            : [];


        const orderCoffee = (customer, drinkValue, ...additives) => {
            let message = `سفارش شما تکمیل شد✅
            👤 نام : ${customer}
            🍹نوشیدنی : ${drinkValue} 
            `
            message += (additives.length > 0)
                ? `➕افزودنی : \n- ${additives.join("\n- ")}`
                : "❌افزودنی ندارد";

            const newOrder = document.createElement("li");
            newOrder.innerText = message;
            listOrder.appendChild(newOrder);

            return;
        }

        orderCoffee(customer, drinkValue, ...additives);
        customerName.value = "";
        drink.value = "";
        extra.value = "";
    }

}

const changeTheme = () => {
    const theme = document.querySelector(".orderBox")
    theme.classList.toggle("bgc_dark");
}

const emptyBox = () => {
    listOrder.replaceChildren();
}