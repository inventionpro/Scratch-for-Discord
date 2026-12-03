import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { Types } from '../types.js';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_select_option';
const blockData = {
  message0: '%{BKY_COMP_SELECT_OPTION}',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_value',
      name: 'LABEL',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'VALUE',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'DESC',
      check: Types.String
    },
    {
      type: 'input_value',
      name: 'EMOJI',
      check: Types.Emoji
    },
    {
      type: 'input_value',
      name: 'DEFAULT',
      check: Types.Boolean
    }
  ],
  previousStatement: null,
  nextStatement: null,
  colour: '#1D4CA6',
  tooltip: '%{BKY_COMP_SELECT_OPTION_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#string-select'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_label = javascriptGenerator.valueToCode(block, 'LABEL', javascriptGenerator.ORDER_ATOMIC);
  let value_value = javascriptGenerator.valueToCode(block, 'VALUE', javascriptGenerator.ORDER_ATOMIC);
  let value_desc = javascriptGenerator.valueToCode(block, 'DESC', javascriptGenerator.ORDER_ATOMIC);
  let value_emoji = javascriptGenerator.valueToCode(block, 'EMOJI', javascriptGenerator.ORDER_ATOMIC);
  let value_default = javascriptGenerator.valueToCode(block, 'DEFAULT', javascriptGenerator.ORDER_ATOMIC);
  return `{${value_desc ? `\n  description: ${value_desc},` : ''}${value_emoji ? `\n  emoji: ${value_emoji},` : ''}${value_default ? `\n  default: ${value_default},` : ''}
  label: ${value_label},
  value: ${value_value}
},`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_SELECT_OPTION_EMPTY',
    types: ['LABEL', 'VALUE']
  }
]);
