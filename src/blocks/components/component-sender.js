import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { registerRestrictions } from '../../restrictions.js';
import { Types } from '../types.js';

const blockName = 'comp_sender';
const blockData = {
  message0: '%{BKY_COMP_SENDER}',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_statement',
      name: 'COMP'
    }
  ],
  output: Types.ComponentsV2,
  colour: '#2361d3',
  tooltip: '%{BKY_COMP_SENDER_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_comp = javascriptGenerator.statementToCode(block, 'COMP');
  return [`{
  flags: Discord.MessageFlags.IsComponentsV2,
  components: [${value_comp}]
}`, javascriptGenerator.ORDER_ATOMIC];
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_SENDER_EMPTY',
    types: ['COMP']
  }
]);
