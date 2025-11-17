  import {formatCurrency} from '../scripts/utils/money.js'
  // Basic test case 
  console.log('test suite : formatCurrency')
  console.log('Converts cents to dollars')
  if(formatCurrency(2095) === '20.95'){
    console.log('passed');
  } else{
    console.log('failed');
  }

  // Edge test case || tricky values to test 
  console.log('works with 0')
  if(formatCurrency(0) === '0.00'){
    console.log('passed');
  } else{
    console.log('failed');
  }

  console.log('Rounds up to the nearest cents')
  if(formatCurrency(2000.5) === '20.01'){
    console.log('passed');
  } else{
    console.log('failed');
  }