const OPERATIONS = {
    sum: '+',
    substract: '-',
    multiply: '*',
    divison: '/'
};

function calculate({a, b, operation}) {
    let result = null;
    
    switch (operation) {
        case OPERATIONS.sum:
            result = sum(a, b);
            break;
        
        case OPERATIONS.substract:
            result = substract(a, b);    
            break;
        
        case OPERATIONS.multiply:
            result = multiply(a, b);
            break;
        
        case OPERATIONS.divison:
          if (b === 0) {
              result = 'Помилка: ділення на нуль неможливе';
              break;
          }  
        result = divison(a, b);
            break;
        default:
            break;
    } 
    
    return result;
}