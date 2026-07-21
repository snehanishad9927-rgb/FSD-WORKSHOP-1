function showBill(){
let total=0;
  let rows = document.querySelectorAll("table tr");

    for(let i=1;i<rows.length;i++)
    {
        let check = rows[i].querySelector(".buy");
        let qty = rows[i].querySelector(".qty").value;
        let price = parseInt(rows[i].querySelector(".price").innerHTML);
        if(check.checked)
        {
            if(qty=="" || qty<=0)
            {
                qty=1;
            }

            total = total + price*qty;
        }
    }

    document.getElementById("bill").innerHTML="Total Bill = ₹"+total;
}

function resetPage()
{
    location.reload();
}