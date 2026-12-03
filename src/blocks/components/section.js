import * as Blockly from 'blockly/core';
import { javascriptGenerator } from 'blockly/javascript';
import { registerRestrictions } from '../../restrictions.js';

const blockName = 'comp_section';
const blockData = {
  message0: '%{BKY_COMP_SECTION}',
  args0: [
    {
      type: 'input_dummy'
    },
    {
      type: 'input_statement',
      name: 'ACCESSORY'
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
  tooltip: '%{BKY_COMP_SECTION_TOOLTIP}',
  helpUrl: 'https://docs.discord.com/developers/components/reference#section'
};

Blockly.Blocks[blockName] = {
  init: function () {
    this.jsonInit(blockData);
  }
};

javascriptGenerator.forBlock[blockName] = (block) => {
  let value_accessory = javascriptGenerator.statementToCode(block, 'ACCESSORY');
  let value_comp = javascriptGenerator.statementToCode(block, 'COMP');
  return `new Discord.SectionBuilder({
    accessory: [${value_accessory}][0],
    components: [${value_comp}]
  }),`;
};

registerRestrictions(blockName, [
  {
    type: 'notempty',
    message: 'COMP_SECTION_EMPTY',
    types: ['ACCESSORY', 'COMP']
  }
]);
