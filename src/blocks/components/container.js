import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_container';
const blockData = {
  message0: '%{BKY_COMP_CONTAINER}',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_value',
      name: 'ACCENT',
      check: Types.Color
    },
    {
      type: 'input_value',
      name: 'SPOILER',
      check: Types.Boolean
    },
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
  tooltip: '%{BKY_COMP_CONTAINER_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#container'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_accent = javascriptGenerator.valueToCode(block, 'ACCENT', javascriptGenerator.ORDER_ATOMIC);
  let value_spoiler = javascriptGenerator.valueToCode(block, 'SPOILER', javascriptGenerator.ORDER_ATOMIC);
  let value_comp = javascriptGenerator.statementToCode(block, 'COMP');
  return `new Discord.ContainerBuilder({
    components: [${value_comp}]
  })${value_accent ? `\n  .setAccentColor(0x${value_accent.slice(1, -1).replace(/0x|#/, '')})` : ''}${value_spoiler ? `\n  .setSpoiler(${value_spoiler})` : ''},`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_CONTAINER_EMPTY',
    types: ['COMP']
  }
]);
