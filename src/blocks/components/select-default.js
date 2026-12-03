import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_select_default';
const blockData = {
  message0: '%{BKY_COMP_SELECT_DEFAULT}',
  args0: [
    {
      type: 'field_dropdown',
      name: 'TYPE',
      options: [
        ['User', 'User'],
        ['Role', 'Role'],
        ['Channel', 'Channel']
      ]
    },
    {
      type: 'input_value',
      name: 'ID',
      check: Types.String
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: '#1D4CA6',
  tooltip: '%{BKY_COMP_SELECT_DEFAULT_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#string-select'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_type = block.getFieldValue('TYPE');
  let value_id = javascriptGenerator.valueToCode(block, 'ID', javascriptGenerator.ORDER_ATOMIC);
  return `{
  type: Discord.SelectMenuDefaultValueType.${value_type},
  id: ${value_id}
},`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_SELECT_DEFAULT_EMPTY',
    types: ['ID']
  }
]);
