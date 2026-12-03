import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_mention_select';
const blockData = {
  message0: '%{BKY_COMP_MENTION_SELECT}',
  args0: [
    {
      type: 'field_dropdown',
      name: 'TYPE',
      options: [
        ['User', 'User'],
        ['Role', 'Role'],
        ['Mentionable', 'Mentionable']
      ]
    },
    {
      type: 'input_dummy'
    },
    {
      type: 'input_value',
      name: 'ID',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'PLACEHOLDER',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'DISABLED',
      check: Types.Boolean
    },
    {
      type: 'input_value',
      name: 'REQUIRED',
      check: Types.Boolean
    },
    {
      type: 'input_value',
      name: 'MINIMUM',
      check: Types.Number
    },
    {
      type: 'input_value',
      name: 'MAXIMUM',
      check: Types.Number
    },
    {
      type: 'input_dummy'
    },
    {
      type: 'input_statement',
      name: 'OPTS'
    }
  ],
  inputsInline: false,
  previousStatement: null,
  nextStatement: null,
  colour: '#1D4CA6',
  tooltip: '%{BKY_COMP_MENTION_SELECT_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#mentionable-select'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_type = block.getFieldValue('TYPE');
  let value_id = javascriptGenerator.valueToCode(block, 'ID', javascriptGenerator.ORDER_ATOMIC);
  let value_placeholder = javascriptGenerator.valueToCode(block, 'PLACEHOLDER', javascriptGenerator.ORDER_ATOMIC);
  let value_disabled = javascriptGenerator.valueToCode(block, 'DISABLED', javascriptGenerator.ORDER_ATOMIC);
  let value_required = javascriptGenerator.valueToCode(block, 'REQUIRED', javascriptGenerator.ORDER_ATOMIC);
  let value_minimum = javascriptGenerator.valueToCode(block, 'MINIMUM', javascriptGenerator.ORDER_ATOMIC);
  let value_maximum = javascriptGenerator.valueToCode(block, 'MAXIMUM', javascriptGenerator.ORDER_ATOMIC);
  let value_opts = javascriptGenerator.statementToCode(block, 'OPTS');
  return `new Discord.${value_type}SelectMenuBuilder()
  .setCustomId(${value_id})${value_placeholder ? `\n  .setPlaceholder(${value_placeholder})` : ''}${value_disabled ? `\n  .setDisabled(${value_disabled})` : ''}${value_required ? `\n  .setRequired(${value_required})` : ''}${value_minimum ? `\n  .setMinValues(${value_minimum})` : ''}${value_maximum ? `\n  .setMaxValues(${value_maximum})` : ''}${value_opts ? `\n  .setDefaultValues(${value_opts})` : ''},`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_OTHER_SELECT_EMPTY',
    types: ['ID']
  }
]);
