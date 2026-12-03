import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_file';
const blockData = {
  message0: '%{BKY_COMP_FILE}',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_value',
      name: 'NAME',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'SPOILER',
      check: Types.Boolean
    }
  ],
  inputsInline: false,
  previousStatement: null,
  nextStatement: null,
  colour: '#2361d3',
  tooltip: '%{BKY_COMP_FILE_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#file'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_name = javascriptGenerator.valueToCode(block, 'NAME', javascriptGenerator.ORDER_ATOMIC);
  let value_spoiler = javascriptGenerator.valueToCode(block, 'SPOILER', javascriptGenerator.ORDER_ATOMIC);
  return `new Discord.FileBuilder()
  .setURL('attachment://'+${value_name})${value_spoiler ? `\n  .setSpoiler(${value_spoiler})` : ''},`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_FILE_EMPTY',
    types: ['NAME']
  }
]);
