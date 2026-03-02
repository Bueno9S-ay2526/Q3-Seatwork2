function CDiscount() {
    let budget = document.getElementById("budget").value;
    let Dvalue = budget * 0.20;
    
    document.getElementById("Devalue").innerHTML = Dvalue;

    `
    
    <button type="button" class="btn btn-info">Acer</button>
    <button type="button" class="btn btn-info">Asus</button>
    <button type="button" class="btn btn-info">Lenovo</button>
    <p class="mt-3">Eligeble Discount</p>
    <div class="btn btn-success" id="Devalue" type="button">0</div>
    
    `
}
