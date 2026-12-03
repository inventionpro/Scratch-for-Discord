import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';

const blockName = 'comp_separator';
const blockData = {
  message0: '%{BKY_COMP_SEPARATOR}',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_value',
      name: 'HIDDEN',
      check: Types.Boolean
    },
    {
      type: 'input_value',
      name: 'BIG',
      check: Types.Boolean
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: '#2361d3',
  tooltip: '%{BKY_COMP_SEPARATOR_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#separator'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_hidden = javascriptGenerator.valueToCode(block, 'HIDDEN', javascriptGenerator.ORDER_ATOMIC);
  let value_big = javascriptGenerator.valueToCode(block, 'BIG', javascriptGenerator.ORDER_ATOMIC);
  return `new Discord.SeparatorBuilder()${value_hidden ? `\n  .setDivider(!${value_hidden})` : ''}${value_big ? `\n  .setSpacing(Discord.SeparatorSpacingSize.${value_big === 'true' ? 'Large' : 'Small'}` : ''},`;
};
