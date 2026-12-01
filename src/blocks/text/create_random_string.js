import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { T, Types } from '../types.js';

const blockName = 'create_random_string';
const blockData = {
  message0: 'create random string with the length of %1',
  args0: [
    {
      type: 'input_value',
      name: 'TEXT',
      check: T(Types.Number, Types.String)
    }
  ],
  colour: '195',
  output: Types.String,
  tooltip: 'Creates a truly random string of characters (a-zA-Z0-9)',
  helpUrl: ''
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  const text = javascriptGenerator.valueToCode(block, 'TEXT', javascriptGenerator.ORDER_ATOMIC);
  return [`S4D_makeid(${text})`, javascriptGenerator.ORDER_NONE];
};
