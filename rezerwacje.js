function oblicz()
{
    var cena_za_dzien=50;
    var dorosli = document.getElementById("dorosli").value;
    var dzieci = document.getElementById("dzieci").value;
    var ilosc_dni = document.getElementById("dni").value;

    var koszt = ilosc_dni*cena_za_dzien*(dzieci+dorosli);

    if(!isNaN(dorosli))
    {

        if(zgoda.checked)
        {
            document.getElementById("blok2").innerHTML="Dokonałeś rezerwacji na "+ilosc_dni+" dni<br> dla "+dorosli+" dorosłych i "+dzieci+" dzieci.<br>";
            document.getElementById("blok2").innerHTML+="Koszt całkowity noclegów wynosi "+koszt+" zł.";
            
        }
        else
            alert("Błąd danych!");

    }
    else
        document.getElementById("blok1").innerHTML="Nie wyrażono zgody!";
}