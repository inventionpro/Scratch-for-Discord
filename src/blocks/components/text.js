import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_text_display';
const blockData = {
  message0: '%{BKY_COMP_TEXT_DISPLAY}',
  args0: [
    {
      type: 'input_value',
      name: 'TEXT',
      check: Types.String
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: '#2361d3',
  tooltip: '%{BKY_COMP_SELECT_OPTION_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#text-display'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_text = javascriptGenerator.valueToCode(block, 'TEXT', javascriptGenerator.ORDER_ATOMIC);
  return `new Discord.TextDisplayBuilder()
  .setContent(${value_text}),`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_TEXT_DISPLAY_EMPTY',
    types: ['TEXT']
  }
]);
