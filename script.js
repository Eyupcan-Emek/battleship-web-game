document.addEventListener('DOMContentLoaded', function () {
    const gridSize = 10;
    const grid = document.getElementById('grid');
    const cells = [];

    for (let i = 0; i < gridSize; i++) {                                // 10x10 alan yapıyor
        for (let j = 0; j < gridSize; j++) {
            const cell = document.createElement('div');                 //div in içine cell diye divler oluşturuyor
            cell.classList.add('cell');                                 // divin içinde ki divlere cell ismini veriyor
            cell.dataset.row = i;
            cell.dataset.col = j;
            grid.appendChild(cell);                                     // celleri grid div in içine appendChill ediyor
            cells.push(cell);                                           // celleri cells'e pushluyor
        }
    }

    const shipLengths = [5, 4, 3, 3, 2];                                // gemi uzunluğu için değişken oluşturuyor
    const ships = [];                                                   // boş bir değişken oluşturuyor
    for (const length of shipLengths) {                                 //shiplengths i length içine atıyor.
        const orientation = Math.random() < 0.5 ? 'horizontal' : 'vertical';  //dikey ve yatay mı olduğunu buluyor.
        let row, col;                                                   //row ve col değişkenlerinin olduğunu söylüyor ve let yani
        if (orientation === 'horizontal') {                             //eğen orientation horizontal olursan aşşağıda ki kod satırı çalışsın.
            row = Math.floor(Math.random() * gridSize);                 // row da rastgele bir konum seçiyor 0-10 arasında ve bunu gride size dan
                                                                        //gelen değer ile çarpıp sığıp sığmadığına bakıyor.
            col = Math.floor(Math.random() * (gridSize - length + 1)); //rowda ki işlemi bu sefer col için yapıyor ve sığıp sığmadığına bakıyor.
        } else {                                                        // eğer orientation horizontal yerine vertical gelirse yaptığı işlemi vertical için yapıcak.
            row = Math.floor(Math.random() * (gridSize - length + 1));     //row da sığıp sığmadığı ve yeri random koyuyor.
            col = Math.floor(Math.random() * gridSize);                    // col da işlemi yapıyor.
        }
        const ship = [];            //ship diye bir dizi oluşturuyor ve sabit const olan
        for (let i = 0; i < length; i++) {
            if (orientation === 'horizontal') {
                ship.push({ row, col: col + i });
            } else {
                ship.push({ row: row + i, col });
            }
        }
        ships.push(ship);
    }
    for (const cell of cells) { // celli const yapıp parçalıyor ve içine cellsde ki değerleri cell in içine atıyor
        cell.addEventListener('click', function () {   // eğer celllerden birine bile tıklanırsa click yani aşşağıda ki kod satırı çalışıcak
            const row = parseInt(cell.dataset.row);   // sabit row numarasını cell.dataset.row dan buluyor söylüyor ve row a atıyor.
            const col = parseInt(cell.dataset.col);   // sabit col numarasını cell.dataset.col dan buluyor söylüyor ve col a atıyor.
            const isHit = checkHit(row, col);   // 
            if (isHit) {
                cell.classList.add('hit');
            } else {
                cell.classList.add('miss');
            }
        });
    }

    function checkHit(row, col) {
        for (const ship of ships) {
            for (const position of ship) {
                if (position.row === row && position.col === col) {
                    return true;
                }
            }
        }
        return false;
    }
});