import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_action_row';
const blockData = {
  message0: '%{BKY_COMP_ACTION_ROW}',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_statement',
      name: 'COMP'
    }
  ],
  inputsInline: false,
  previousStatement: null,
  nextStatement: null,
  colour: '#2361d3',
  tooltip: '%{BKY_COMP_ACTION_ROW_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#action-row'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_comp = javascriptGenerator.statementToCode(block, 'COMP');
  return `new Discord.ActionRowBuilder()
  .setComponents(${value_comp}),`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_ACTION_ROW_EMPTY',
    types: ['COMP']
  }
]);
